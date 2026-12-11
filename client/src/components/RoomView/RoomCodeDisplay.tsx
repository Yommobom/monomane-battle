interface Props {
  roomCode: string;
  playerCount: 1 | 2;
}

export function RoomCodeDisplay({ roomCode, playerCount }: Props) {
  return (
    <div className="room-code-display">
      <h2>招待コード</h2>
      <div className="room-code-box">
        <output aria-label="招待コード" className="invite-code">{roomCode}</output>
      </div>
      <p className="player-count-text">参加人数：{playerCount}/2人</p>
      <div className="waiting-text-area" role="status" aria-live="polite">
        <span>相手を待っています</span>
        <span className="waiting-dots" aria-hidden="true">
          <span>.</span>
          <span>.</span>
          <span>.</span>
        </span>
      </div>
    </div>
  );
}