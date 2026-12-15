import { Link, useNavigate } from 'react-router';
import Button from '../base/button';
import Panel from '../base/panel';
import React from 'react';

function AuthPage() {
  const [token, setToken] = React.useState<null | string>(null);
  const navigate = useNavigate();

  return (
    <div className="auth-page">
      <Panel>
        <div>
            <h1>Войдите в аккаунт</h1>
            <h3>Введите свой токен</h3>
            <input onChange={e => setToken(e.target.value)}></input>
            <Button onClicked={
                (callback: any) => {
                    if (token != null) {
                      var myStorage = window.localStorage;
                      myStorage.setItem("token", token);
                      navigate("/");
                      callback(true);
                    }
                    else {
                      callback(false);
                    }
                    
                }
            }>Вход</Button>
            <h3>Нет токена?</h3>
            <Link to="/register">Зарегистрируйтесь</Link>
        </div>
      </Panel>
    </div>
  );
}

export default AuthPage;
