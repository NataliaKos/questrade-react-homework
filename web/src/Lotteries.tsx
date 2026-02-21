import { CircularProgress } from '@mui/material';
import LotteryItem from './LotteryItem';

type Status = 'running' | 'finished';

interface Lottery {
  id: string;
  name: string;
  prize: string;
  type: string;
  status: Status;
}

interface LotteriesProps {
  readonly lotteries: Lottery[];
  readonly isLoading: boolean;
  readonly error: string | null;
  readonly selectedLotteries: string[];
  readonly onSelectLottery: (id: string) => void;
}

function Lotteries(props: LotteriesProps) {
  const { lotteries, isLoading, error, selectedLotteries, onSelectLottery } = props;

  if (isLoading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', padding: '24px' }}>
        <CircularProgress />
      </div>
    );
  }

  if (error) {
    return (
      <h3 style={{ textAlign: 'center', padding: '24px', color: '#d32f2f' }}>
        {error}
      </h3>
    );
  }

  if (lotteries.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '24px 32px' }}>
        <div style={{ fontSize: '28px', marginBottom: '16px' }}>&#9785;</div>
        <div style={{ color: '#000000', fontSize: '18px' }}>
          There are no lotteries currently
        </div>
      </div>
    );
  }

  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '16px',
    padding: '0',
  };

  return (
    <div style={gridStyle}>
      {lotteries.map((lottery) => {
        return (
          <LotteryItem
            key={lottery.id}
            lottery={lottery}
            isSelected={selectedLotteries.includes(lottery.id)}
            onSelect={onSelectLottery}
          />
        );
      })}
    </div>
  );
}

export default Lotteries;
