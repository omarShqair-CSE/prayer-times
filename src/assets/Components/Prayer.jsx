export default function PrayerCard({ name, time, isNext }) {
    return (
        <div className={`prayer-card ${isNext ? 'next' : ''}`}>
            <h3>{name}</h3>
            <p>{time}</p>
        </div>
    );
}
