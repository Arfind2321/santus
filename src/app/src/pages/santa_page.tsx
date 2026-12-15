import './gift_page.css';
import './santa_page.css';
import React, { useEffect } from 'react';
import Panel from '../base/panel';
import { useNavigate } from 'react-router';
import CircularAvatar from '../base/circularAvatar';
import Button from '../base/button';
import CircularLoader from '../base/circularLoader';
import { getSanta, setNote, setStatus } from '../api/serverApi';
import Santa from '../models/santa';
import { GetGiftStatusMinimalName } from '../models/giftStatuses';
import { renderLabelToCanvas } from './qr_station_page';

export default function SantaPage() {
    const [info, setInfo] = React.useState<null | Santa>(null);
    const [status, setCurrentStatus] = React.useState(0);

    const [show, setShow] = React.useState(false);
    const [showNote, setShowNote] = React.useState(false);
    const navigate = useNavigate();

    const [note, setCurrentNote] = React.useState('');
    const [annonceNote, setAnnonceNote] = React.useState(false);

    useEffect(() => {
        async function fetchGift() {
            const resp = await getSanta();

            if (resp == null) {
                navigate("/");
                return;
            }

            setCurrentStatus(resp["status"]);
            setCurrentNote(resp["note"]);
            setAnnonceNote(resp["annonceNote"]);
            setInfo(new Santa(resp["status"], resp["name"], resp["wish"], resp["unwish"], resp["id"], resp["note"], resp["annonceNote"], resp["uid"]));
        }

        if (info == null) {
            fetchGift();
        }
    });

    if (info == null) {
        return <CircularLoader></CircularLoader>;
    }

    return (
        <div>
            <Panel>
                <div className='gift-part'>
                    <h1>Ты даришь подарок:</h1>
                    {!show ? 
                        <Button onClicked={
                            (callback: any) => {
                                setShow(true);
                                callback(true);
                            }
                        }>Показать</Button> :
                        <div>
                            <div className='avatar'>
                                <CircularAvatar userid={info.id}></CircularAvatar>
                            </div>
                            <h1>{info.name}</h1>
                            <h2>
                                Что желает получить: {info.wish}
                            </h2>
                            <h2>
                                Что не желает получить: {info.unwish}
                            </h2>
                            <Button onClicked={
                                (callback: any) => {
                                    setShow(false);
                                    callback(true);
                                }
                            }>Скрыть</Button>
                        </div>
                    }
                    <h3>Статус подарка: {GetGiftStatusMinimalName(status)}</h3>
                    {
                        status < 4 ?
                        <Button onClicked={
                            async (callback: any) => {
                                if (await setStatus(status+1)) {
                                    setCurrentStatus(status+1);
                                    callback(true);
                                }
                                else {
                                    callback(false);
                                }
                            }
                        }>Сменить статус подарка на: {GetGiftStatusMinimalName(status+1)}</Button> : 
                        <div>
                            <h3>Ура! Подарок готов</h3>
                            <Button onClicked={
                                async (callback: any) => {
                                    const canvas = document.createElement('canvas');
                                    renderLabelToCanvas(canvas, info.uid);

                                    var link = document.createElement('a');
                                    link.download = `qr.png`;
                                    link.href = canvas.toDataURL()
                                    link.click();

                                    callback(true);
                                }
                            }>Скачать QR код для подарка</Button>
                        </div>
                    }
                    <Panel>
                        <div>
                            <h2>Записка</h2>
                            {
                                !showNote ? 
                                <Button onClicked={
                                    (callback: any) => {
                                        setShowNote(true);
                                        callback(true);
                                    }
                                }>Показать</Button> :
                                <div>
                                    <div className='column'>
                                        {
                                            info.status == 5 ? <h4>Вы не можете изменить записку после вручения подарка</h4> : ""
                                        }
                                        <textarea readOnly={info.status == 5} onChange={e => setCurrentNote(e.target.value)} value={note} cols={40} rows={5}></textarea>
                                        <label>
                                        <input type="checkbox" disabled={info.status == 5} onChange={e => setAnnonceNote((e.target.checked))} checked={annonceNote}></input>
                                        Зачитать записку при вручении подарка
                                        </label>
                                    </div>
                                    {
                                        info.status != 5 ?
                                        <Button onClicked={
                                            async (callback: any) => {
                                                if (await setNote(JSON.stringify({
                                                    note: note.trim(),
                                                    annonceNote: annonceNote
                                                }))) {
                                                    callback(true, "Применено");
                                                }
                                                else {
                                                    callback(false, "Применить");
                                                }
                                            }
                                        }>Применить</Button> : ""
                                    }

                                    <Button onClicked={
                                        (callback: any) => {
                                            setShowNote(false);
                                            callback(true);
                                        }
                                    }>Скрыть</Button>
                                </div>
                            }
                        </div>
                    </Panel>
                    <Button onClicked={
                            (callback: any) => {
                                navigate("/");
                                callback(true);
                            }
                    }>Назад</Button>
                </div>
            </Panel>
        </div>
    );
}

