import './main_page.css';
import React, { useEffect } from 'react';
import Panel from '../base/panel';
import { useNavigate } from 'react-router';
import CircularAvatar from '../base/circularAvatar';
import Button from '../base/button';
import CircularLoader from '../base/circularLoader';
import User from '../models/user';
import { getGame, getMe, makeAuthorizedGETRequest, removePlayer, setAdmin } from '../api/serverApi';
import Game from '../models/game';

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

function getCrown(user: User) {
    return user.adminLevel != 0 ? (user.adminLevel == 1 ? <img className='svg-element' src="crown-silver.svg"/> : <img className='svg-element' src="crown-gold.svg"/>) : "";
}

function callConfirmationDialog(body: any, okAction: Function, cancelAction: Function) {
    if (window.confirm(body)) {
        okAction();
    }
    else {
        cancelAction();
    }
}

export default function MainPage() {
    const [user, setUser] = React.useState<null | User>(null);
    const [game, setGame] = React.useState<null | Game>(null);
    const [players, setPlayers] = React.useState<null | any>(null);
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
            
            setUser(new User(resp["id"], resp["name"], resp["wish"], resp["unwish"], resp["adminLevel"]));
        }

        async function fetchGame() {
            const resp = await getGame();

            if (resp == null) {
                navigate("/auth");
                myStorage.removeItem("token")
                return;
            }

            setPlayers(resp["players"].map((person: any) => 
            <li>
                <div className='player-part'>
                    <div className='player-part-avatar'>
                        <CircularAvatar userid={person.id}></CircularAvatar>
                    </div>
                    <h2>{person.name} {person.surName} {getCrown(person)}</h2>
                    {
                        user!.adminLevel != 0 && person.id != user!.id && person.adminLevel != 2 ?
                        <div>
                            <Button className="compressedButton" onClicked={
                                (callback: any) => {
                                    callConfirmationDialog("Вы точно хотите его удалить?", async () => {
                                        if (await removePlayer(person.id)) {
                                            setGame(null);
                                            callback(true);
                                        }
                                        else {
                                            callback(false);
                                        }
                                    }, () => callback(false));
                                }
                            }>X</Button>
                            {
                                user!.adminLevel == 2 ? 
                                <img className='svg-element' src={person.adminLevel == 0 ? "crown-red.svg" : "crown-silver.svg"} onClick={
                                    async () => {
                                        if (await setAdmin(person.id, person.adminLevel == 0)) {
                                            await sleep(300);
                                            setGame(null);
                                        }
                                    }
                                }></img> : ""
                            }
                        </div> : ""
                    }
                </div>
            </li>));

            setGame(new Game(resp["started"], resp["players"]));
        }

        if (user == null) {
            fetchProfile();
        }
        else {
            if (game == null) {
                fetchGame();
            }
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
                            <h1>Это вы {getCrown(user)}</h1>
                            <div className='me-part-1'>
                                <CircularAvatar userid={user.id} ></CircularAvatar>
                                <h2>{user.name}</h2>
                            </div>
                            <Button onClicked={
                                    (callback: any) => {
                                        navigate("/me");
                                        callback(true);
                                    }
                            }>Изменить</Button>
                            <Button onClicked={
                                    (callback: any) => {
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
                                            (callback: any) => {
                                                navigate("/santa");
                                                callback(true);
                                            }
                                        }>Я дарю</Button>
                                        <Button onClicked={
                                            (callback: any) => {
                                                navigate("/gift");
                                                callback(true);
                                            }
                                        }>Мне подарят</Button>
                                        {
                                        user.adminLevel != null && user.adminLevel != 0 ?  
                                            <div>
                                                <Button onClicked={
                                                    async (callback: any) =>  {
                                                        navigate("/gifts");
                                                        callback(true);
                                                    }
                                                }>Показать информацию о сантах</Button> 
                                                <Button onClicked={
                                                        (callback: any) => {
                                                            navigate("/station");
                                                            callback(true);
                                                        }
                                                }>QR для подарков</Button>
                                                <Button onClicked={
                                                    async (callback: any) =>  {
                                                        navigate("/manualGifing");
                                                        callback(true);
                                                    }
                                                }>Ручная выдача</Button> 
                                                <Button onClicked={
                                                    async (callback: any) =>  {
                                                        navigate("/autoGifing");
                                                        callback(true);
                                                    }
                                                }>Автоматическая выдача</Button> 
                                            </div>:
                                            ""
                                            
                                        }
                                        {
                                        user.adminLevel == 2 ?  
                                            <Button onClicked={
                                                (callback: any) => {
                                                    callConfirmationDialog("Вы точно хотите отменить игру?", async () => {
                                                        if (await makeAuthorizedGETRequest("/api/game/stop")) {
                                                            window.location.reload();
                                                            callback(true);
                                                        }
                                                        else {
                                                            callback(false);
                                                        }
                                                    }, () => callback(false));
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
                                        user.adminLevel == 2 ?  
                                            <Button onClicked={
                                                (callback: any) => {
                                                    callConfirmationDialog("Вы точно хотите начать игру?", async () => {
                                                        if (await makeAuthorizedGETRequest("/api/game/start")) {
                                                            window.location.reload();
                                                            callback(true);
                                                        }
                                                        else {
                                                            callback(false);
                                                        }
                                                    }, () => callback(false));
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
                        {
                            user.adminLevel == 2 ? 
                            <h5>Нажмите на корону, чтобы назначить администратором</h5> : ""
                        }
                        <h1>Участников {players!.length}:</h1>
                        <nav>
                            <ul>
                                {players!}
                            </ul>
                        </nav>
                    </Panel>
                </div>
            </Panel>
        </div>
    );
}



