import './gift_page.css';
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
import { getSanta, setStatus } from '../api/serverApi';

export default function SantaPage() {
    const [info, setInfo] = React.useState(null);
    const [status, setCurrentStatus] = React.useState(0);

    const [show, setShow] = React.useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        async function fetchGift() {
            const resp = await getSanta();

            if (resp == null) {
                navigate("/");
                return;
            }

            setCurrentStatus(resp["status"]);
            setInfo(new Santa(resp["status"], resp["name"], resp["wish"], resp["unwish"]));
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
                        status != 4 ?
                        <Button onClicked={
                            (callback) => {
                                if (setStatus(status+1) != null) {
                                    setCurrentStatus(status+1);
                                    callback(true);
                                }
                                else {
                                    callback(false);
                                }
                            }
                        }>Сменить статус подарка на: {GetGiftStatusMinimalName(status+1)}</Button> : <h3>Ура! Подарок готов</h3>
                    }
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

