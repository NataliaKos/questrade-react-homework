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
  readonly isSearching?: boolean;
  readonly searchQuery?: string;
}

function Lotteries(props: LotteriesProps) {
  const { lotteries, isLoading, error, selectedLotteries, onSelectLottery, isSearching, searchQuery } = props;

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
    const message = isSearching 
      ? `No search results for "${searchQuery}"` 
      : 'There are no lotteries currently';
    
    return (
      <div style={{ textAlign: 'center', padding: '64px 32px' }}>
        <div style={{ fontSize: '48px', marginBottom: '16px' }}>☹</div>
        <div style={{ color: '#000000', fontSize: '14px' }}>
          {message}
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
