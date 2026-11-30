import './gift_page.css';
import React, { useEffect } from 'react';
import Panel from '../base/panel';
import User from '../models/user'
import { useNavigate } from 'react-router';
import Game from '../models/game';
import CircularAvatar from '../base/circularAvatar';
import Button from '../base/button';
import CircularLoader from '../base/circularLoader';
import { getGift } from '../api/serverApi';

export default function GiftPage() {
    const [status, setStatus] = React.useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        async function fetchGift() {
            const resp = await getGift();

            if (resp == null) {
                navigate("/");
                return;
            }

            setStatus(resp["status"]);
        }

        if (status == null) {
            fetchGift();
        }
    });

    if (status == null) {
        return <CircularLoader></CircularLoader>;
    }

    return (
        <div>
            <Panel>
                <div className='gift-part'>
                    <h1>Статус твоего подарка:</h1>
                    <div className='gift-statuses'>
                        <Panel><h2>{status == 0 ? "> " : ""} Санта ещё не знает, что дарит тебе подарок</h2></Panel>
                        <Panel><h2>{status == 1 ? "> " : ""} Санта узнал о твоём подарке</h2></Panel>
                        <Panel><h2>{status == 2 ? "> " : ""} Санта ищет подарок для тебя</h2></Panel>
                        <Panel><h2>{status == 3 ? "> " : ""} Санта ждёт, пока приедет твой подарок и собрает его</h2></Panel>
                        <Panel><h2>{status == 4 ? "> " : ""} Подарок готов к вручению</h2></Panel>
                    </div>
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