type Status = 'running' | 'finished';

interface Lottery {
  id: string;
  name: string;
  prize: string;
  type: string;
  status: Status;
}

interface LotteryItemProps {
  readonly lottery: Lottery;
}

function LotteryItem(props: LotteryItemProps) {
  const { lottery } = props;

  const itemStyle = {
    border: '1px solid #e0e0e0',
    borderRadius: '8px',
    padding: '24px',
    backgroundColor: '#ffffff',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
    cursor: 'pointer',
    position: 'relative' as const,
    display: 'flex',
    flexDirection: 'column' as const,
  };

  const iconStyle = {
    position: 'absolute' as const,
    top: '16px',
    right: '16px',
    fontSize: '20px',
    color: '#757575',
    cursor: 'pointer',
  };

  const nameStyle = {
    color: '#000000',
    margin: 0,
    marginBottom: '8px',
    fontSize: '18px',
    fontWeight: 700,
  };

  const prizeStyle = {
    color: '#757575',
    fontSize: '14px',
    marginBottom: 'auto',
  };

  const idStyle = {
    color: '#9e9e9e',
    fontSize: '10px',
    marginTop: '16px',
    wordBreak: 'break-all' as const,
  };

  return (
    <div style={itemStyle}>
      <div style={iconStyle}>↻</div>
      <h4 style={nameStyle}>{lottery.name}</h4>
      <div style={prizeStyle}>{lottery.prize}</div>
      <div style={idStyle}>{lottery.id}</div>
    </div>
  );
}

export default LotteryItem;
