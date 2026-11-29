import './main_page.css';
import React, { useEffect } from 'react';
import Panel from '../base/panel';
import User from '../models/user'
import { useNavigate } from 'react-router';
import Game from '../models/game';
import CircularAvatar from '../base/circularAvatar';
import Button from '../base/button';
import CircularLoader from '../base/circularLoader';

export default function MainPage() {
    const [loading, setLoading] = React.useState(true);
    const [user, setUser] = React.useState(null);
    const [game, setGame] = React.useState(null);
    const [players, setPlayers] = React.useState(null);
    const navigate = useNavigate();

    var myStorage = window.localStorage;
    const token = myStorage.getItem("token");

    useEffect(() => {
        async function fetchProfile() {
            const resp = await me(token);

            if (resp == null) {
                console.log(1);
                navigate("/auth");
                myStorage.removeItem("token")
                return;
            }
            
            setUser(new User(resp["id"], resp["name"], resp["wish"], resp["unwish"]));
        }

        async function fetchGame() {
            const resp = await getGame(token);

            if (resp == null) {
                navigate("/auth");
                myStorage.removeItem("token")
                return;
            }

            setPlayers(resp["players"].map(person => 
            <li>
                <div className='player-part'>
                    <CircularAvatar userid={person.id}></CircularAvatar>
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
                                    () => {
                                        navigate("/me");
                                    }
                            }>Изменить</Button>
                            <Button onClicked={
                                    () => {
                                        myStorage.removeItem("token");
                                        navigate("/auth");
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
                                            () => {
                                                navigate("/santa");
                                            }
                                        }>Я дарю</Button>
                                        <Button onClicked={
                                            () => {
                                                navigate("/gift");
                                            }
                                        }>Мне подарят</Button>
                                    </div>
                                ) :
                                (
                                    <div>
                                       <h1>Игра пока что не началась</h1>
                                       {
                                        user.id == 1 ?  
                                            <Button onClicked={
                                                async () =>  {
                                                    if (await makeAuthorizedGETRequest("/api/game/start", token)) {
                                                        window.location.reload();
                                                    }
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
                        <h1>Участники:</h1>
                        <ul>
                            {players}
                        </ul>
                    </Panel>
                </div>
            </Panel>
        </div>
    );
}

async function me(token) {
  return await makeAuthorizedGETRequest("/api/gifting/getMe", token);
}

async function getGame(token) {
  return await makeAuthorizedGETRequest("/api/game/get", token);
}

async function makeAuthorizedGETRequest(url, token) {
  try {
    var resp = await fetch(url, {
      method: "GET",
      //mode: "no-cors",
      cache: "no-cache",
      credentials: "same-origin",
      headers: {
        "Authorization": token,
        "Content-Type": "application/json",
      }
    });

    if (resp.status == 200) {
        try {
            return await resp.json();
        }
        catch {

        }
        return true;
    }

    return null;
  }
  catch(ex) {
    console.error(ex);
    return null;
  }
}