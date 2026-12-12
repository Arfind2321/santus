import './gift_page.css';
import './santa_page.css';
import React, { useEffect } from 'react';
import Panel from '../base/panel';
import User from '../models/user'
import { useNavigate } from 'react-router';
import Game from '../models/game';
import CircularAvatar from '../base/circularAvatar';
import Button from '../base/button';
import CircularLoader from '../base/circularLoader';
import Santa from '../models/santa';
import { GetGiftStatusMinimalName } from '../models/giftStatuses';
import { getSanta, setNote, setStatus } from '../api/serverApi';

export default function SantaPage() {
    const [info, setInfo] = React.useState(null);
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
            setInfo(new Santa(resp["status"], resp["name"], resp["wish"], resp["unwish"], resp["id"], resp["note"], resp["annonceNote"]));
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
                            (callback) => {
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
                                (callback) => {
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
                            (callback) => {
                                if (setStatus(status+1)) {
                                    setCurrentStatus(status+1);
                                    callback(true);
                                }
                                else {
                                    callback(false);
                                }
                            }
                        }>Сменить статус подарка на: {GetGiftStatusMinimalName(status+1)}</Button> : <h3>Ура! Подарок готов</h3>
                    }
                    <Panel>
                        <div>
                            <h2>Записка</h2>
                            {
                                !showNote ? 
                                <Button onClicked={
                                    (callback) => {
                                        setShowNote(true);
                                        callback(true);
                                    }
                                }>Показать</Button> :
                                <div>
                                    <div className='column'>
                                        <textarea onChange={e => setCurrentNote(e.target.value)} value={note} cols="40" rows="5"></textarea>
                                        <label>
                                        <input type="checkbox" onChange={e => setAnnonceNote((e.target.checked))} checked={annonceNote}></input>
                                        Зачитать записку при вручении подарка
                                        </label>
                                    </div>
                                    <Button onClicked={
                                        (callback) => {
                                            if (setNote(JSON.stringify({
                                                note: note.trim(),
                                                annonceNote: annonceNote
                                            }))) {
                                                callback(true, "Применено");
                                            }
                                            else {
                                                callback(false, "Применить");
                                            }
                                        }
                                    }>Применить</Button>

                                    <Button onClicked={
                                        (callback) => {
                                            setShowNote(false);
                                            callback(true);
                                        }
                                    }>Скрыть</Button>
                                </div>
                            }
                        </div>
                    </Panel>
                    <Button onClicked={
                            (callback) => {
                                navigate("/");
                                callback(true);
                            }
                    }>Назад</Button>
                </div>
            </Panel>
        </div>
    );
}

