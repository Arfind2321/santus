import './panel.css';

function Panel({children}) {
  return (
    <div className="glass-card">
        {children}
    </div>
  );
}

export default Panel;