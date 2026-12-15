import './manual_gifting_page.css';
import React, { useEffect } from 'react';
import Panel from '../base/panel';
import { useNavigate } from 'react-router';
import CircularAvatar from '../base/circularAvatar';
import Button from '../base/button';
import CircularLoader from '../base/circularLoader';

import { qrcanvas } from 'qrcanvas';

/*
    Изначально на этой странице должна была быть функция печати на термопринтере, 
    но она работала некорректно, поэтому включить её в прод билд нельзя.
    Однако стирать полностью её не буду, она мне может пригодиться, так что не обращайте на неё внимания
*/

//import {
//    MEDIA,
//  requestPrinters,
//  type PrinterAdapter,
//} from '@thermal-label/marklife-web';
import { getGame, getUIDByGifterId } from '../api/serverApi';

// 56x44 мм при 203 DPI (~8 px/мм)
//const LABEL_WIDTH_MM = 56;
//const LABEL_HEIGHT_MM = 44;
const CANVAS_WIDTH = 448;
const CANVAS_HEIGHT = 352;

export function renderLabelToCanvas(canvas: any, code: string) {
  canvas.width = CANVAS_WIDTH;
  canvas.height = CANVAS_HEIGHT;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

  try {
    const bcCanvas = qrcanvas({
        data: code,
        size: 200
    });
    
    const dx = Math.max(0, Math.floor((CANVAS_WIDTH - bcCanvas.width) / 2));
    const dy = Math.max(0, Math.floor((CANVAS_HEIGHT - bcCanvas.height) / 2));
    ctx.drawImage(bcCanvas, dx, dy);
  } catch {
    return;
  }
}


export default function QRStationPage() {
    const [players, setPlayers] = React.useState<null | any>(null);
    const navigate = useNavigate();

    //const [code, setCode] = React.useState('000000');
    //const [printer, setPrinter] = React.useState<null | PrinterAdapter>(null);
    //const [printerName, setPrinterName] = React.useState('');
    //const [status, setStatus] = React.useState('Не подключено');
    //const [busy, setBusy] = React.useState(false);

    //const canvasRef = React.useRef(null);

    //useEffect(() => {
    //    if (canvasRef.current) {
    //        renderLabelToCanvas(canvasRef.current, code);
    //    }
    //}, [code]);

    /*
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

    async function handlePrint(code: string) {
        console.log("1");
        const trimmed = code.trim();
        if (!trimmed) {
            setStatus('Введите значение штрихкода');
            return;
        }
        console.log("2");

        const canvas = document.createElement('canvas');
        renderLabelToCanvas(canvas, code);
        if (!canvas) return;

        console.log("3");
        setBusy(true);
        try {
            console.log("4");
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
            console.log("5");
            setStatus('Отправка этикетки 56×44 мм на печать...');

            const media = {
                id: 'gapforStik',
                name: 'cool',
                type: 'die-cut',
                kind: 'gap',
                widthMm: LABEL_WIDTH_MM,
                heightMm: LABEL_HEIGHT_MM,
            };

            console.log("printing");
            await activePrinter.print(extractDataFromCanvas(canvas), MEDIA.GAP_50X30);
            setStatus(`Напечатано: ${trimmed}`);
        } catch (err) {
            setStatus(`Ошибка печати: ${err instanceof Error ? err.message : String(err)}`);
        } finally {
            setBusy(false);
        }
    }

    function extractDataFromCanvas(canvas: any) {
        const ctx = canvas.getContext('2d');

        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        
        return {
            width: imageData.width,
            height: imageData.height,
            data: new Uint8Array(
                imageData.data.buffer,
                imageData.data.byteOffset,
                imageData.data.byteLength
            )
        }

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
    }
    */


    useEffect(() => {
        async function fetchPlayers() {
            const resp = await getGame();

            if (resp == null) {
                navigate("/");
                return;
            }

            setPlayers(resp["players"].map(person => 
            <li>
                <Panel>
                    <div className='player-part'>
                        <div className='player-part-avatar'>
                            <CircularAvatar userid={person.id}></CircularAvatar>
                        </div>
                        <h2>{person.name} {person.surName}</h2>
                        <Button onClicked={
                            async (callback: any) => {
                                const request = await getUIDByGifterId(person.id);
                                if (request != null) {
                                    const uid = request["uid"];
                                    const canvas = document.createElement('canvas');
                                    renderLabelToCanvas(canvas, uid);

                                    var link = document.createElement('a');
                                    link.download = `${person.name} ${person.surName}.png`;
                                    link.href = canvas.toDataURL()
                                    link.click();

                                    callback(true);

                                    //setCode(uid);
                                    //console.log(code);
                                    //handlePrint(uid);
                                }
                                else {
                                    callback(false);
                                }
                            }
                        }>
                            Скачать QR
                        </Button>
                    </div>
                </Panel>
            </li>));
        }
        
        if (players == null) {
            fetchPlayers();
        }
    });

    if (players == null) {
        return <CircularLoader></CircularLoader>;
    }

    return (
        <div>
            <Panel>
                <div className='gifting-page'>
                    <Panel>
                        <div>
                            <h2>Выберите человека кто дарит подарок и наклейте qr на подарок</h2>
                            {
                                players.length != 0 ?
                                <nav>
                                    <ul>
                                        {players}
                                    </ul>
                                </nav> : <h3>ой блин</h3>
                            }
                            <Button onClicked={
                                    (callback: any) => {
                                        navigate("/");
                                        callback(true);
                                    }
                            }>Назад</Button>
                        </div>
                    </Panel>
                </div>
            </Panel>
        </div>
    );
}



