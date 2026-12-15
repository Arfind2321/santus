import { isProd } from '../api/serverApi';
import './circularAvatar.css';

export default function CircularAvatar({userid}: any) {
  return (
    <img src={`${!isProd ? "http://localhost" : ""}/static-img/${userid}.png`} onError={({ currentTarget }) => {
        currentTarget.onerror = null; // prevents looping
        currentTarget.src = (!isProd ? "http://localhost" : "") + `/static-img/default.png`;
    }} className="circular-avatar"/>
  );
}