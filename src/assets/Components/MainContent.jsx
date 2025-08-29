import { useEffect, useState } from 'react';
import Header from './Header';
import PrayerCard from './Prayer';

export default function MainContent() {
    const [prayerTimes, setPrayerTimes] = useState({});
    const [dateReadable, setDateReadable] = useState('');
    const [nextPrayer, setNextPrayer] = useState('');

    const displayedPrayers = ['Fajr', 'Sunrise', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];

    useEffect(() => {
        fetch(
            'https://api.aladhan.com/v1/timingsByCity?city=Ramallah&country=Palestine&method=8'
        )
            .then(resp => resp.json())
            .then(data => {
                const allTimes = data.data.timings;
                setPrayerTimes(allTimes);
                setDateReadable(data.data.date.readable);

                const now = new Date();
                const upcomingPrayer = displayedPrayers.find(name => {
                    const time = allTimes[name];
                    const [hour, min] = time.split(':').map(Number);
                    const prayerDate = new Date();
                    prayerDate.setHours(hour, min, 0);
                    return prayerDate > now;
                });
                setNextPrayer(upcomingPrayer || 'Fajr');
            });
    }, []);

    return (
        <div className="main-content">
            <Header dateReadable={dateReadable} nextPrayer={nextPrayer} />
            <div className="prayer-cards">
                {displayedPrayers.map(name => (
                    <PrayerCard
                        key={name}
                        name={name}
                        time={prayerTimes[name]}
                        isNext={name === nextPrayer}
                    />
                ))}
            </div>
        </div>
    );
}
