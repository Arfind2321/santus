import './manual_gifting_page.css';
import React from 'react';
import Panel from '../base/panel';
import { useNavigate } from 'react-router';
import Button from '../base/button';
import Html5QrcodePlugin from '../qr_scanner';
import { giftByUID } from '../api/serverApi';
import GiftResult from '../models/giftResult';

export default function QRGiftingPage() {
    const [giftResult, setGiftResult] = React.useState<null | GiftResult>(null);
    const [isError, setIsError] = React.useState(false);
   const [lockedOut, setlockedOut] = React.useState(false);
    const navigate = useNavigate();

    var latestFails = [] as any;

    const onNewScanResult = async (decodedText: string, _decodedResult: string) => {
        if (giftResult == null) {
            if (!latestFails.includes(decodedText)) {
                if (lockedOut) return;
                setlockedOut(true);
                const resp = await giftByUID(decodedText);
                if (resp != null) {
                    setGiftResult(new GiftResult(resp["to"], resp["note"]));
                }
                else {
                    setIsError(true);
                    setlockedOut(false);
                    latestFails.push(decodedText);
                }
            }
            else {
                setIsError(true);
            }
        }
    };

    return (
        <div>
            <Panel>
                <div className='gifting-page'>
                    <Panel>
                        {
                            giftResult == null ?
                            <div>
                                {
                                    isError ? <h5>Этот код не сработал, попробуйте другой</h5> : ""
                                }
                                <Html5QrcodePlugin
                                    fps={5}
                                    qrbox={250}
                                    disableFlip={false}
                                    qrCodeSuccessCallback={onNewScanResult}
                                />
                                <Button onClicked={
                                        (callback: any) => {
                                            navigate("/");
                                            callback(true);
                                        }
                                }>Назад</Button>
                            </div> :
                            <div>
                                <h1>Подарок выдан!</h1>
                                <Panel>
                                    <h2>{giftResult.to}</h2>
                                </Panel>
                                <h3>Записка:</h3>
                                {
                                    giftResult.note == null ? <h3>Записка скрыта или пуста</h3> :
                                    <textarea readOnly={true} value={giftResult.note}></textarea>
                                }
                                <Button onClicked={
                                        (callback: any) => {
                                            setGiftResult(null);
                                            setlockedOut(false);
                                            setIsError(false);
                                            callback(true);
                                        }
                                }>Продолжить</Button>
                            </div>
                        }
                    </Panel>
                </div>
            </Panel>
        </div>
    );
}



