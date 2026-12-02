import './main_page.css';
import React, { useEffect } from 'react';
import Panel from '../base/panel';
import User from '../models/user'
import { useNavigate } from 'react-router';
import Game from '../models/game';
import CircularAvatar from '../base/circularAvatar';
import Button from '../base/button';
import CircularLoader from '../base/circularLoader';
import { getGame, getMe, makeAuthorizedGETRequest } from '../api/serverApi';

export default function MainPage() {
    const [user, setUser] = React.useState(null);
    const [game, setGame] = React.useState(null);
    const [players, setPlayers] = React.useState(null);
    const navigate = useNavigate();

    var myStorage = window.localStorage;

    useEffect(() => {
        async function fetchProfile() {
            const resp = await getMe();

            if (resp == null) {
                navigate("/auth");
                myStorage.removeItem("token")
                return;
            }
            
            setUser(new User(resp["id"], resp["name"], resp["wish"], resp["unwish"]));
        }

        async function fetchGame() {
            const resp = await getGame();

            if (resp == null) {
                navigate("/auth");
                myStorage.removeItem("token")
                return;
            }

            setPlayers(resp["players"].map(person => 
            <li>
                <div className='player-part'>
                    <div className='player-part-avatar'>
                        <CircularAvatar userid={person.id}></CircularAvatar>
                    </div>
                    <h2>{person.name} {person.surName}</h2>
                </div>
            </li>));

            setGame(new Game(resp["started"], resp["players"]));
        }

        if (user == null) {
            fetchProfile();
        }
        
        if (game == null) {
            fetchGame();
        }
    });

    if (user == null || game == null) {
        return <CircularLoader></CircularLoader>;
    }

    return (
        <div>
            <Panel>
                <div className='main-page'>
                    <Panel>
                        <div className='me-part'>
                            <h1>Это вы</h1>
                            <div className='me-part-1'>
                                <CircularAvatar userid={user.id} ></CircularAvatar>
                                <h2>{user.name} {user.surName}</h2>
                            </div>
                            <Button onClicked={
                                    (callback) => {
                                        navigate("/me");
                                        callback(true);
                                    }
                            }>Изменить</Button>
                            <Button onClicked={
                                    (callback) => {
                                        myStorage.removeItem("token");
                                        navigate("/auth");
                                        callback(true);
                                    }
                            }>Выйти</Button>
                        </div>
                    </Panel>
                    <Panel>
                        <div>
                            <h1>Игра:</h1>
                            {
                                game.started ? 
                                (
                                    <div>
                                        <h1>Игра началась!</h1>
                                        <Button onClicked={
                                            (callback) => {
                                                navigate("/santa");
                                                callback(true);
                                            }
                                        }>Я дарю</Button>
                                        <Button onClicked={
                                            (callback) => {
                                                navigate("/gift");
                                                callback(true);
                                            }
                                        }>Мне подарят</Button>
                                        {
                                        user.id == 1 || user.id == 11 ?  
                                            <Button onClicked={
                                                async (callback) =>  {
                                                    navigate("/gifts");
                                                    callback(true);
                                                }
                                            }>Показать информацию о сантах</Button> :
                                            ""
                                        }
                                        {
                                        user.id == 1 ?  
                                            <Button onClicked={
                                                async (callback) =>  {
                                                    if (await makeAuthorizedGETRequest("/api/game/stop")) {
                                                        window.location.reload();
                                                        callback(true);
                                                    }
                                                    callback(false);
                                                }
                                            }>Отменить игру</Button> :
                                            ""
                                        }
                                    </div>
                                ) :
                                (
                                    <div>
                                       <h1>Игра пока что не началась</h1>
                                       {
                                        user.id == 1 ?  
                                            <Button onClicked={
                                                async (callback) =>  {
                                                    if (await makeAuthorizedGETRequest("/api/game/start")) {
                                                        window.location.reload();
                                                        callback(true);
                                                    }
                                                    callback(false);
                                                }
                                            }>Начать игру</Button> :
                                            ""
                                       }
                                    </div>
                                )
                            }
                        </div>
                    </Panel>
                    <Panel>
                        <h1>Участников {players.length}:</h1>
                        <nav>
                            <ul>
                                {players}
                            </ul>
                        </nav>
                    </Panel>
                </div>
            </Panel>
        </div>
    );
}



