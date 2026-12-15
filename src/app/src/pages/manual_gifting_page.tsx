import './manual_gifting_page.css';
import React, { useEffect } from 'react';
import Panel from '../base/panel';
import { useNavigate } from 'react-router';
import CircularAvatar from '../base/circularAvatar';
import Button from '../base/button';
import CircularLoader from '../base/circularLoader';
import { getUngiftedPlayers, giftByTargetID } from '../api/serverApi';

export default function ManualGiftingPage() {
    const [players, setPlayers] = React.useState<null | any>(null);
    const [note, setNote] = React.useState<null | string>(null);
    const navigate = useNavigate();

    useEffect(() => {
        async function fetchPlayers() {
            const resp = await getUngiftedPlayers();

            if (resp == null) {
                navigate("/");
                return;
            }

            setPlayers(resp["players"].map((person: any) => 
            <li>
                <Panel>
                    <div className='player-part'>
                        <div className='player-part-avatar'>
                            <CircularAvatar userid={person.id}></CircularAvatar>
                        </div>
                        <h2>{person.name} {person.surName}</h2>
                        <Button onClicked={
                            async (callback: any) => {
                                const request = await giftByTargetID(person.id);
                                if (request != null) {
                                    if (request.note != null) {
                                        setNote(request.note);
                                    }
                                    fetchPlayers();
                                    callback(true);
                                }
                                else {
                                    callback(false);
                                }
                            }
                        }>
                            Подарить
                        </Button>
                    </div>
                </Panel>
            </li>));
        }
        
        fetchPlayers();
    }, []);

    if (players == null) {
        return <CircularLoader></CircularLoader>;
    }

    return (
        <div>
            <Panel>
                <div className='gifting-page'>
                    <Panel>
                        {
                            note == null ?
                            <div>
                                {
                                    players.length != 0 ?
                                    <nav>
                                        <ul>
                                            {players}
                                        </ul>
                                    </nav> : <h3>Все подарки выданы</h3>
                                }
                            </div> :
                            <div>
                                <h2>Записка</h2>
                                <h3>{note}</h3>
                                <Button onClicked={
                                    (callback: any) => {
                                        setNote(null);
                                        callback(true);
                                    }
                                }>
                                    Назад
                                </Button>
                            </div>
                        }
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



