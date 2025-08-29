export default function Header({ dateReadable, nextPrayer }) {
    return (
        <div className="header">
            <h2>{dateReadable}</h2>
            <h1>فلسطين</h1>
            <p className="next-prayer">الصلاة القادمة: {nextPrayer}</p>
        </div>
    );
}
