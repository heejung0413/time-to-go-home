import React, { useState, useEffect } from "react";

interface TimeLeft {
  hours: number;
  minutes: number;
  seconds: number;
  isAfterWork: boolean;
}

const CountdownTimer: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    hours: 0,
    minutes: 0,
    seconds: 0,
    isAfterWork: false,
  });

  const calculateTimeLeft = (): TimeLeft => {
    const now = new Date();
    const currentHour = now.getHours();
    const currentMinute = now.getMinutes();
    const currentSecond = now.getSeconds();

    // 퇴근 시간: 오후 7시 (19:00)
    const targetHour = 19;
    const targetMinute = 0;
    const targetSecond = 0;

    // 이미 퇴근 시간이 지났는지 확인
    if (currentHour >= targetHour) {
      return {
        hours: 0,
        minutes: 0,
        seconds: 0,
        isAfterWork: true,
      };
    }

    // 남은 시간 계산
    let hoursLeft = targetHour - currentHour - 1;
    let minutesLeft = 59 - currentMinute;
    let secondsLeft = 60 - currentSecond;

    if (secondsLeft === 60) {
      secondsLeft = 0;
      minutesLeft += 1;
    }

    if (minutesLeft === 60) {
      minutesLeft = 0;
      hoursLeft += 1;
    }

    return {
      hours: hoursLeft,
      minutes: minutesLeft,
      seconds: secondsLeft,
      isAfterWork: false,
    };
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatNumber = (num: number): string => {
    return num.toString().padStart(2, "0");
  };

  if (timeLeft.isAfterWork) {
    return (
      <div className="countdown-container after-work">
        <h1>🎉 퇴근 시간입니다! 🎉</h1>
        <p>오늘 하루도 수고하셨습니다!</p>
      </div>
    );
  }

  return (
    <div className="countdown-container">
      <h1>퇴근까지 남은 시간</h1>
      <div className="time-display">
        <div className="time-unit">
          <span className="time-value">{formatNumber(timeLeft.hours)}</span>
          <span className="time-label">시간</span>
        </div>
        <span className="separator">:</span>
        <div className="time-unit">
          <span className="time-value">{formatNumber(timeLeft.minutes)}</span>
          <span className="time-label">분</span>
        </div>
        <span className="separator">:</span>
        <div className="time-unit">
          <span className="time-value">{formatNumber(timeLeft.seconds)}</span>
          <span className="time-label">초</span>
        </div>
      </div>
      <p className="encouragement">조금만 더 힘내세요! 💪</p>
    </div>
  );
};

export default CountdownTimer;
