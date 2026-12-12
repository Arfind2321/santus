import { useEffect, useRef, useState } from 'react';
import JsBarcode from 'jsbarcode';
import {
  MEDIA,
  requestPrinters,
  type PrinterAdapter,
} from '@thermal-label/marklife-web';

import {
  type MediaDescriptor,
  type RawImageData
} from '@thermal-label/marklife-core';

// 56x44 мм при 203 DPI (~8 px/мм)
const LABEL_WIDTH_MM = 56;
const LABEL_HEIGHT_MM = 44;
const CANVAS_WIDTH = 448;
const CANVAS_HEIGHT = 352;

function renderLabelToCanvas(canvas: HTMLCanvasElement, code: string) {
  canvas.width = CANVAS_WIDTH;
  canvas.height = CANVAS_HEIGHT;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Белый фон
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

  // Временный canvas для штрихкода
  const bcCanvas = document.createElement('canvas');
  try {
    JsBarcode(bcCanvas, code || '4607001234567', {
      format: 'CODE128',
      width: 3,
      height: 185,
      displayValue: true,
      fontSize: 28,
      fontOptions: 'bold',
      margin: 10,
      background: '#ffffff',
      lineColor: '#000000',
    });
  } catch {
    ctx.fillStyle = '#000000';
    ctx.font = 'bold 24px sans-serif';
    ctx.fillText('Некорректные символы для Code128', 24, 170);
    return;
  }

  // Центрируем штрихкод на этикетке 448x352
  const dx = Math.max(0, Math.floor((CANVAS_WIDTH - bcCanvas.width) / 2));
  const dy = Math.max(0, Math.floor((CANVAS_HEIGHT - bcCanvas.height) / 2));
  ctx.drawImage(bcCanvas, dx, dy);
}

export function App() {
  const [code, setCode] = useState('4607001234567');
  const [printer, setPrinter] = useState<PrinterAdapter | null>(null);
  const [printerName, setPrinterName] = useState<string>('');
  const [status, setStatus] = useState<string>('Не подключено');
  const [busy, setBusy] = useState<boolean>(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (canvasRef.current) {
      renderLabelToCanvas(canvasRef.current, code);
    }
  }, [code]);

  async function handleConnect() {
    setBusy(true);
    setStatus('Открытие окна выбора Bluetooth-принтера...');
    try {
      const result = await requestPrinters({
        transport: 'bluetooth-gatt',
      });
      const selected = result.primary;
      if (!selected) {
        setStatus('Принтер не выбран');
        return;
      }

      setPrinter(selected);
      setPrinterName(selected.model ?? 'Marklife D210');
      setStatus(`Подключено: ${selected.model ?? 'Marklife D210'}`);
    } catch (err) {
      setStatus(`Ошибка подключения: ${err instanceof Error ? err.message : String(err)}`);
    } finally {
      setBusy(false);
    }
  }

  async function handleDisconnect() {
    setBusy(true);
    try {
      setPrinter(null);
      setPrinterName('');
      setStatus('Отключено');
    } catch (err) {
      setStatus(`Ошибка отключения: ${err instanceof Error ? err.message : String(err)}`);
    } finally {
      setBusy(false);
    }
  }

  async function handlePrint() {
    const trimmed = code.trim();
    if (!trimmed) {
      setStatus('Введите значение штрихкода');
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;

    setBusy(true);
    try {
      let activePrinter = printer;
      if (!activePrinter) {
        setStatus('Подключение к принтеру...');
        const result = await requestPrinters({ transport: 'bluetooth-gatt' });
        activePrinter = result.primary ?? null;
        if (!activePrinter) {
          setStatus('Принтер не выбран');
          return;
        }
        setPrinter(activePrinter);
        setPrinterName(activePrinter.model ?? 'Marklife D210');
      }

      setStatus('Отправка этикетки 56×44 мм на печать...');

      const media = {
        id: 'gapforStik',
        name: 'cool',
        type: 'die-cut',
        kind: 'gap',
        widthMm: LABEL_WIDTH_MM,
        heightMm: LABEL_HEIGHT_MM,
      } as MediaDescriptor;

      await activePrinter.print(extractDataFromCanvas(canvas), media);
      setStatus(`Напечатано: ${trimmed}`);
    } catch (err) {
      setStatus(`Ошибка печати: ${err instanceof Error ? err.message : String(err)}`);
    } finally {
      setBusy(false);
    }
  }

  function extractDataFromCanvas(canvas: HTMLCanvasElement): RawImageData {
    const ctx = canvas.getContext('2d');

    const imageData = ctx!.getImageData(0, 0, canvas.width, canvas.height);
    
    return {
      width: imageData.width,
      height: imageData.height,
      data: new Uint8Array(
        imageData.data.buffer,
        imageData.data.byteOffset,
        imageData.data.byteLength
      )
    }
  }

  return (
    <main
      style={{
        maxWidth: 520,
        margin: '32px auto',
        padding: 16,
        fontFamily: 'system-ui, sans-serif',
        display: 'grid',
        gap: 14,
      }}
    >
      <h1 style={{ margin: 0, fontSize: 22 }}>Marklife D210 • 56×44 мм</h1>

      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <button onClick={handleConnect} disabled={busy}>
          {printer ? `Подключено (${printerName})` : 'Подключить по Bluetooth'}
        </button>
        {printer && (
          <button onClick={handleDisconnect} disabled={busy}>
            Отключить
          </button>
        )}
      </div>

      <label style={{ display: 'grid', gap: 6 }}>
        <span>Данные штрихкода (Code128)</span>
        <input
          type="text"
          value={code}
          disabled={busy}
          onChange={(e) => setCode(e.target.value)}
          placeholder="Введите текст или цифры"
          style={{ padding: 10, fontSize: 16 }}
        />
      </label>

      <div
        style={{
          border: '1px solid #ccc',
          borderRadius: 8,
          padding: 12,
          background: '#fafafa',
          display: 'flex',
          justifyContent: 'center',
        }}
      >
        <canvas
          ref={canvasRef}
          style={{
            width: '100%',
            maxWidth: 360,
            height: 'auto',
            border: '1px dashed #999',
            background: '#fff',
          }}
        />
      </div>

      <button
        onClick={handlePrint}
        disabled={busy}
        style={{ padding: '12px 16px', fontSize: 16, fontWeight: 600 }}
      >
        Напечатать 56×44 мм
      </button>

      <div
        style={{
          padding: 12,
          borderRadius: 8,
          background: '#f1f5f9',
          fontSize: 14,
        }}
      >
        <strong>Статус:</strong> {status}
      </div>
    </main>
  );
}

export default App;
