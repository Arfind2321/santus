import { isProd } from '../api/serverApi';
import './circularAvatar.css';

export default function CircularAvatar({userid}) {
  return (
    <img src={`${!isProd ? "http://127.0.0.1" : ""}/static-img/${userid}.png`} onError={({ currentTarget }) => {
        currentTarget.onerror = null; // prevents looping
        currentTarget.src = (!isProd ? "http://127.0.0.1" : "") + `/static-img/default.png`;
    }} className="circular-avatar"/>
  );
}