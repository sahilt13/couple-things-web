import React from 'react';

// Pronouns alternate he / she / he / she deliberately. The invisible load is a
// pattern both partners fall into, and four anecdotes all blaming one gender
// would read as taking a side — in an app whose entire premise is that the work
// should be shared.
const anecdotes = [
  {
    quote: "I assumed he set up auto-pay for the Wi-Fi. He assumed I did. We found out neither of us did when the internet cut out in the middle of my huge remote presentation. Nothing screams romance like frantically tethering to a mobile hotspot.",
    author: "— Disconnected in Denver",
    color: "var(--color-orange)"
  },
  {
    quote: "We agreed to book our holiday flights on Tuesday. I researched airlines, compared layovers, and picked the perfect seats. She was 'in charge of clicking buy.' She forgot, prices doubled on Wednesday, and now we are flying at 4 AM on Spirit Airlines.",
    author: "— Middle Seat Survivor",
    color: "var(--color-blue)"
  },
  {
    quote: "I spent four weeks planning a gorgeous housewarming party. I bought the drinks, curated the playlist, and handled 40 RSVPs. My husband's only job was to buy ice. He showed up with a single, melted bag from the gas station 20 minutes after everyone arrived.",
    author: "— Warm Drinks, Cold Heart",
    color: "var(--color-pink)"
  },
  {
    quote: "For our anniversary, she told me to 'dress nice' and that it was a surprise. The surprise was that she forgot to make a reservation, and we ended up eating lukewarm drive-thru burgers in a parked car.",
    author: "— Michelin Star Dreams",
    color: "var(--color-purple)"
  }
];

const TheProblem = () => {
  return (
    <section style={{ padding: '100px 24px', position: 'relative', textAlign: 'center' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <h2 className="section-title gradient-text">
          The "Invisible Load" is real.
        </h2>

        <p className="subtitle-large">
          You paid the rent. They took out the trash. But who is figuring out the itinerary for next month's trip? Who is tracking the RSVPs for Saturday's house party? Who noticed we’re completely out of coffee?
        </p>

        <p className="subtitle-regular" style={{ marginBottom: '24px', textAlign: 'center' }}>
          It's called the "invisible load"—the silent, exhausting mental gymnastics of anticipating, planning, and executing life as a team. Especially when you're navigating a new relationship or moving in together, juggling chores, finances, social calendars, and quality time can quickly turn a sweeping romance into an administrative nightmare. The mental weight of just *remembering* to manage life is heavy, and constantly reminding your partner to do it is even heavier.
        </p>

        <p className="subtitle-regular" style={{ marginBottom: '64px', textAlign: 'center' }}>
          When couples argue, it’s rarely just about the dishes. It’s about feeling seen and valued for the immense behind-the-scenes effort you put into building a life together. We built Couple Things so you can finally put that administrative burden down. It’s a dedicated space to get organized, communicate openly, and tackle life collaboratively.
        </p>

        <div className="horizontal-scroll-container" style={{
          display: 'flex',
          overflowX: 'auto',
          gap: '32px',
          alignItems: 'stretch',
          paddingBottom: '20px',
          /* Hide scrollbar styles inline for simplicity */
          scrollbarWidth: 'none',
          msOverflowStyle: 'none'
        }}>
          <style>
            {`
              .horizontal-scroll-container::-webkit-scrollbar {
                display: none;
              }
            `}
          </style>
          {anecdotes.map((anecdote, index) => (
            <div
              key={index}
              className="glass mobile-anecdote-card"
              style={{
                display: 'flex',
                flexDirection: 'column',
                padding: '24px',
                borderRadius: '16px',
                textAlign: 'left',
                borderLeft: `6px solid ${anecdote.color}`,
                flex: '0 0 auto', /* Prevents squishing */
                width: '320px', /* Fixed width for desktop horizontal scroll */
                minHeight: '260px',
                boxSizing: 'border-box',
                transition: 'transform 0.2s ease',
                boxShadow: '0 10px 30px rgba(0,0,0,0.15)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = `scale(1.02)`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
              }}
            >
              <p className="mobile-anecdote-quote" style={{ fontStyle: 'italic', color: 'var(--text-primary)', fontSize: '1.05rem', marginBottom: '16px', lineHeight: 1.6, flexGrow: 1 }}>
                "{anecdote.quote}"
              </p>
              <span className="mobile-anecdote-author" style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', marginTop: 'auto' }}>
                {anecdote.author}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TheProblem;
