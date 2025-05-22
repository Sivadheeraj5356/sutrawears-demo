
import { useState, useEffect } from 'react';

interface CountdownTimerProps {
  targetDate: Date;
  title: string;
}

const CountdownTimer = ({ targetDate, title }: CountdownTimerProps) => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = targetDate.getTime() - new Date().getTime();
      
      if (difference > 0) {
        return {
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / (1000 * 60)) % 60),
          seconds: Math.floor((difference / 1000) % 60)
        };
      }
      
      return {
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0
      };
    };

    setTimeLeft(calculateTimeLeft());

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    <div className="w-full py-8 bg-threadverse-dark text-white">
      <div className="container text-center">
        <h2 className="text-2xl md:text-3xl font-bold mb-6">{title}</h2>
        
        <div className="flex justify-center space-x-4 md:space-x-8">
          <div className="flex flex-col">
            <div className="bg-threadverse-purple bg-opacity-20 text-threadverse-light text-3xl md:text-5xl font-bold p-4 md:p-6 rounded-lg min-w-[80px] md:min-w-[100px]">
              {timeLeft.days.toString().padStart(2, '0')}
            </div>
            <span className="mt-2 text-sm md:text-base">DAYS</span>
          </div>
          
          <div className="flex flex-col">
            <div className="bg-threadverse-purple bg-opacity-20 text-threadverse-light text-3xl md:text-5xl font-bold p-4 md:p-6 rounded-lg min-w-[80px] md:min-w-[100px]">
              {timeLeft.hours.toString().padStart(2, '0')}
            </div>
            <span className="mt-2 text-sm md:text-base">HOURS</span>
          </div>
          
          <div className="flex flex-col">
            <div className="bg-threadverse-purple bg-opacity-20 text-threadverse-light text-3xl md:text-5xl font-bold p-4 md:p-6 rounded-lg min-w-[80px] md:min-w-[100px]">
              {timeLeft.minutes.toString().padStart(2, '0')}
            </div>
            <span className="mt-2 text-sm md:text-base">MINUTES</span>
          </div>
          
          <div className="flex flex-col">
            <div className="bg-threadverse-purple bg-opacity-20 text-threadverse-light text-3xl md:text-5xl font-bold p-4 md:p-6 rounded-lg min-w-[80px] md:min-w-[100px]">
              {timeLeft.seconds.toString().padStart(2, '0')}
            </div>
            <span className="mt-2 text-sm md:text-base">SECONDS</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CountdownTimer;
