import { Link } from 'react-router-dom';
import { PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';

const wasteData = [
  { name: 'Landfill', value: 85 },
  { name: 'Recycled', value: 15 },
];

const COLORS = ['#e07a5f', '#81b29a'];

function StatCard({ number, label }) {
  return (
    <div className="stat-card">
      <h3 className="stat-number">{number}</h3>
      <p className="stat-label">{label}</p>
    </div>
  );
}

function HomePage() {
  const statsArray = [
    { number: '92M', label: 'Tons of textile waste per year' },
    { number: '20%', label: 'Of global water pollution from fashion' },
    { number: '3,000L', label: 'Water to make one cotton t-shirt' },
    { number: '85%', label: 'Of clothes end up in landfill' },
  ];

  const statCards = statsArray.map((stat) => {
    return <StatCard key={stat.label} number={stat.number} label={stat.label} />;
  });

  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-text">
          <h1>Wear it. Love it. ReWear it.</h1>
          <p>Track your wardrobe, reduce waste, and swap clothes with your community. Every garment you save from a landfill makes a difference.</p>
          <div className="hero-buttons">
            <Link to="/wardrobe" className="btn-primary">My Wardrobe</Link>
            <Link to="/swap" className="btn-secondary">Swap Board</Link>
          </div>
        </div>
        <div className="hero-image">
          <img src="/fashion.png" alt="Sustainable fashion items hanging on a rack" />
        </div>
      </section>

      <section className="stats-section">
        <h2>The Fashion Waste Crisis</h2>
        <div className="stats-grid">
          {statCards}
        </div>
      </section>

      <section className="chart-section">
        <h2>Where Do Clothes End Up?</h2>
        <div className="chart-container">
          <PieChart width={300} height={300}>
            <Pie data={wasteData} cx={150} cy={150} outerRadius={100} dataKey="value">
              {wasteData.map((entry, index) => (
                <Cell key={entry.name} fill={COLORS[index]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </div>
        <p className="chart-caption">85% of all clothing ends up in landfills or incinerators each year.</p>
      </section>

      <section className="how-it-works">
        <h2>How ReWear Works</h2>
        <div className="steps-grid">
          <div className="step-card">
            <img src="/thrift.png" alt="Person organizing clothes in a thrift store" />
            <h3>1. Track Your Wardrobe</h3>
            <p>Add clothes you own and mark their status — keep, donate, repurpose, or swap.</p>
          </div>
          <div className="step-card">
            <img src="/swap.png" alt="People swapping clothes at a community event" />
            <h3>2. Swap with Others</h3>
            <p>Post items you no longer need and browse what others are giving away.</p>
          </div>
          <div className="step-card">
            <img src="/fashion.png" alt="Sustainable fashion items" />
            <h3>3. See Your Impact</h3>
            <p>Watch your impact score grow as you keep clothes out of landfills.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
