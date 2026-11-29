import './circularAvatar.css';

export default function CircularAvatar({userid}) {
  return (
    <img src={`/static-img/${userid}.png`} onError={({ currentTarget }) => {
        currentTarget.onerror = null; // prevents looping
        currentTarget.src = "/static-img/default.png";
    }} className="circular-avatar"/>
  );
}