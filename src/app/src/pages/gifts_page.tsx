import './gifts_page.css';
import React, { useEffect } from 'react';
import Panel from '../base/panel';
import { useNavigate } from 'react-router';
import Button from '../base/button';
import CircularLoader from '../base/circularLoader';
import { getGifts } from '../api/serverApi';
import { GetGiftStatusMinimalName } from '../models/giftStatuses';

export default function GiftsPage() {
    const [show, setShow] = React.useState(false);
    const [gifts, setGifts] = React.useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        async function fetchGifts() {
            const resp = await getGifts();

            if (resp == null) {
                navigate("/");
                return;
            }

            setGifts(resp.map((gift: any) => 
            <li>
                <Panel>
                    <div className='player-part'>
                        <h3>{`${gift.from} -> ${gift.to} : ${GetGiftStatusMinimalName(gift.status)}`}</h3>
                    </div>
                </Panel>
            </li>));
        }

        fetchGifts();
    }, []);

    if (gifts == null) {
        return <CircularLoader></CircularLoader>;
    }

    return (
        <div>
            <Panel>
                <div className='gifts-part'>
                    <h1>Информация о игроках</h1>
                    {
                        !show ?
                        <Button onClicked={
                            (callback: any) => {
                                setShow(true);
                                callback(true);
                            }
                        }>Показать</Button> :
                        <div>
                            <nav>
                                <ul>
                                    {gifts}
                                </ul>
                            </nav>
                            <Button onClicked={
                                (callback: any) => {
                                    setShow(false);
                                    callback(true);
                                }
                            }>Скрыть</Button>
                        </div>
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
    );
}