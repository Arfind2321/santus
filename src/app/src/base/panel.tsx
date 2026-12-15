import './panel.css';

function Panel({children}: any) {
  return (
    <div className="glass-card">
        {children}
    </div>
  );
}

export default Panel;