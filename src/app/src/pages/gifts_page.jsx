import './gift_page.css';
import React, { useEffect } from 'react';
import Panel from '../base/panel';
import User from '../models/user'
import { useNavigate } from 'react-router';
import Game from '../models/game';
import CircularAvatar from '../base/circularAvatar';
import Button from '../base/button';
import CircularLoader from '../base/circularLoader';
import { getGifts } from '../api/serverApi';
import { GetGiftStatusMinimalName } from '../models/giftStatuses';

export default function GiftsPage() {
    const [status, setStatus] = React.useState(null);
    const [gifts, setGifts] = React.useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        async function fetchGifts() {
            const resp = await getGifts();

            if (resp == null) {
                navigate("/");
                return;
            }

            setGifts(resp.map(gift => 
            <li>
                <Panel>
                    <div className='player-part'>
                        <h3>{`${gift.from} -> ${gift.to} : ${GetGiftStatusMinimalName(gift.status)}`}</h3>
                    </div>
                </Panel>
            </li>));
        }

        if (gifts == null) {
            fetchGifts();
        }
    });

    if (gifts == null) {
        return <CircularLoader></CircularLoader>;
    }

    return (
        <div>
            <Panel>
                <div className='gift-part'>
                    <h1>Информация о игроках</h1>
                    <ul>
                        {gifts}
                    </ul>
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