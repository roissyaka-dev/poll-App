import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { usePoll } from '../context/PollContext';
import Button from '../components/Button';
import Card from '../components/Card';

const TakePoll = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { getPoll, votePoll } = usePoll();
    const poll = getPoll(id);
    const [selectedOption, setSelectedOption] = useState(null);

    if (!poll) {
        return (
            <div className="container text-center">
                <h2 style={{ color: 'white' }}>Poll not found</h2>
                <Button variant="primary" onClick={() => navigate('/')} style={{ marginTop: '1rem' }}>Go Home</Button>
            </div>
        );
    }

    const handleVote = () => {
        if (!selectedOption) return;
        votePoll(poll.id, selectedOption);
        navigate(`/results/${poll.id}`);
    };

    return (
        <div className="container" style={{ maxWidth: '800px' }}>
            <Card className="animate-fade-in">
                <h2 style={{ fontSize: '2rem', marginBottom: '2rem', color: 'white' }}>{poll.question}</h2>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {poll.options.map((option) => (
                        <div
                            key={option.id}
                            onClick={() => setSelectedOption(option.id)}
                            className="glass-hover"
                            style={{
                                padding: '1.5rem',
                                borderRadius: 'var(--radius-md)',
                                cursor: 'pointer',
                                border: `2px solid ${selectedOption === option.id ? 'var(--primary)' : 'transparent'}`,
                                background: selectedOption === option.id ? 'rgba(139, 92, 246, 0.1)' : 'rgba(255, 255, 255, 0.03)',
                                transition: 'var(--transition-fast)',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '1rem'
                            }}
                        >
                            <div style={{
                                width: '24px',
                                height: '24px',
                                borderRadius: '50%',
                                border: '2px solid var(--text-muted)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                borderColor: selectedOption === option.id ? 'var(--primary)' : 'var(--text-muted)'
                            }}>
                                {selectedOption === option.id && <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: 'var(--primary)' }} />}
                            </div>
                            <span style={{ fontSize: '1.1rem' }}>{option.text}</span>
                        </div>
                    ))}
                </div>

                <div style={{ marginTop: '3rem' }}>
                    <Button
                        variant="primary"
                        onClick={handleVote}
                        disabled={!selectedOption}
                        style={{ width: '100%', padding: '1rem' }}
                    >
                        Submit Vote
                    </Button>
                </div>
            </Card>
        </div>
    );
};

export default TakePoll;
