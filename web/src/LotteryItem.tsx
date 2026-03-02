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
  readonly isSelected: boolean;
  readonly onSelect: (id: string) => void;
}

function LotteryItem(props: LotteryItemProps) {
  const { lottery, isSelected, onSelect } = props;

  function handleClick() {
    onSelect(lottery.id);
  }

  function handleKeyPress(event: React.KeyboardEvent) {
    if (event.key === 'Enter' || event.key === ' ') {
      onSelect(lottery.id);
    }
  }

  const itemStyle = {
    border: isSelected ? '2px solid #1976d2' : '1px solid #e0e0e0',
    borderRadius: '8px',
    padding: isSelected ? '23px' : '24px',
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
    <div style={itemStyle} onClick={handleClick} onKeyDown={handleKeyPress} role="button" tabIndex={0}>
      <div style={iconStyle}>↻</div>
      <h4 style={nameStyle}>{lottery.name}</h4>
      <div style={prizeStyle}>{lottery.prize}</div>
      <div style={idStyle}>{lottery.id}</div>
    </div>
  );
}

export default LotteryItem;
