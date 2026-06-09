import { ref, update } from 'firebase/database';
import { database } from '../firebase';

function SwapCard({ swap }) {
  const handleClaim = () => {
    const swapRef = ref(database, 'swaps/' + swap.id);
    update(swapRef, { claimed: true }).catch((err) => {
      console.error('Failed to claim swap:', err);
    });
  };

  return (
    <div className={'swap-card' + (swap.claimed ? ' swap-card-claimed' : '')}>
      <div className="swap-card-header">
        <h3>{swap.itemName}</h3>
        <span className="swap-condition">{swap.itemCondition}</span>
      </div>
      <div className="swap-card-details">
        <p><strong>Category:</strong> {swap.itemCategory}</p>
        <p><strong>Size:</strong> {swap.itemSize}</p>
        <p><strong>Description:</strong> {swap.itemDescription}</p>
        <p className="swap-date">Posted: {swap.datePosted}</p>
      </div>
      {swap.claimed
        ? <p className="claimed-badge">Claimed!</p>
        : <button className="btn-primary" onClick={handleClaim}>I Want This!</button>
      }
    </div>
  );
}

export default SwapCard;
