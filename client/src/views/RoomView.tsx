import { observer } from "mobx-react-lite";
import { roomVM } from "../viewmodels/RoomViewModel";
import { RoomChoiceButtons } from "../components/RoomView/RoomChoiceButtons";
import { RoomCodeInput } from "../components/RoomView/RoomCodeInput";
import { RoomCodeDisplay } from "../components/RoomView/RoomCodeDisplay";
import { Notice } from "../components/common/Notice";
import { PoseMarquee } from "../components/common/PoseMarquee";
import "../ui/RoomView.css";

type Props = { mode: "display" } | {
  mode: "choice" | "input";
  onSearch: () => void;
  onBack: () => void;
};

// お家の三角屋根＋煙突のSVG（黒色統一）
function HouseRoof() {
  return (
    <svg className="house-roof" viewBox="0 0 500 125" aria-hidden="true">
      {/* 煙突 */}
      <rect x="355" y="18" width="44" height="58" rx="4" fill="#111827" stroke="#111827" strokeWidth="6" />
      {/* 三角屋根 */}
      <polygon
        points="250,12 14,120 486,120"
        fill="#111827"
        stroke="#111827"
        strokeWidth="6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export const RoomView = observer(function RoomView(props: Props) {
  const { mode } = props;
  const { isLoading, inputRoomCode, roomCode, playerCount, error } = roomVM;

  // 部屋作成完了後（mode === "display"）はお家シルエットのカードで表示
  if (mode === "display") {
    return (
      <div className="room-stage">
        <PoseMarquee />
        <main className="house-card-wrapper room-view">
          <HouseRoof />
          <div className="house-body">
            <h1 className="house-header-banner">部屋作成完了！</h1>
            <div className="screen-body">
              {playerCount !== 0 && (
                <RoomCodeDisplay roomCode={roomCode} playerCount={playerCount} />
              )}
              <Notice error={error} isLoading={isLoading} />
              <button
                className="secondary"
                disabled={isLoading}
                onClick={() => roomVM.leaveRoom()}
              >
                退出する
              </button>
            </div>
          </div>
        </main>
      </div>
    );
  }

  // 部屋選択画面（choice）・部屋参加画面（input）
  return (
    <div className="room-stage">
      <PoseMarquee />
      <main className="screen room-view" style={{ position: "relative", zIndex: 1 }}>
        <h1 className="screen-header">
          {mode === "choice" ? "部屋選択画面" : "部屋参加画面"}
        </h1>
        <div className="screen-body">
          {mode === "choice" && (
            <RoomChoiceButtons
              disabled={isLoading}
              onCreate={() => roomVM.createRoom()}
              onSearch={props.onSearch}
            />
          )}
          {mode === "input" && (
            <RoomCodeInput
              value={inputRoomCode}
              disabled={isLoading}
              onChange={(value) => roomVM.setInputRoomCode(value)}
              onJoin={() => roomVM.joinRoom()}
            />
          )}
          <Notice error={error} isLoading={isLoading} />
          <button
            className="back"
            disabled={isLoading}
            onClick={props.onBack}
          >
            戻る
          </button>
        </div>
      </main>
    </div>
  );
});