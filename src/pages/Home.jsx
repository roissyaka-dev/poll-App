import React from 'react';
import { Link } from 'react-router-dom';
import { BarChart2, Users, Zap } from 'lucide-react';
import Button from '../components/Button';
import Card from '../components/Card';

const Home = () => {
    return (
        <div style={{ padding: '4rem 0', textAlign: 'center' }}>
            <div className="animate-fade-in">
                <h1 style={{ fontSize: '4rem', marginBottom: '1.5rem', lineHeight: 1.1 }}>
                    Create Polls with <br />
                    <span className="text-gradient">Premium Analytics</span>
                </h1>
                <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto 3rem' }}>
                    Instant, real-time polling with beautiful visualizations.
                    No sign-up required. Just create and share.
                </p>

                <Link to="/create">
                    <Button variant="primary" style={{ fontSize: '1.2rem', padding: '1rem 2.5rem' }}>
                        Create Poll Now <Zap size={20} />
                    </Button>
                </Link>
            </div>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '2rem',
                marginTop: '6rem'
            }}>
                {[
                    { icon: <Zap size={32} color="var(--accent)" />, title: 'Instant Creation', desc: 'Create polls in seconds without any friction.' },
                    { icon: <Users size={32} color="var(--secondary)" />, title: 'Live Voting', desc: 'Share your link and get results in real-time.' },
                    { icon: <BarChart2 size={32} color="var(--primary)" />, title: 'Deep Analytics', desc: 'Visualize data with professional charts and graphs.' }
                ].map((item, i) => (
                    <Card key={i} className={`animate-slide-in delay-${(i + 1) * 100}`}>
                        <div style={{ marginBottom: '1rem' }}>{item.icon}</div>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{item.title}</h3>
                        <p style={{ color: 'var(--text-muted)' }}>{item.desc}</p>
                    </Card>
                ))}
            </div>
        </div>
    );
};

export default Home;
