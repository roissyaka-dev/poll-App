import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title } from 'chart.js';
import { Pie, Bar } from 'react-chartjs-2';
import { Share2, RefreshCw, Home } from 'lucide-react';
import { usePoll } from '../context/PollContext';
import Button from '../components/Button';
import Card from '../components/Card';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title);

const Results = () => {
    const { id } = useParams();
    const { getPoll } = usePoll();
    const poll = getPoll(id);

    if (!poll) return <div>Poll not found</div>;

    const totalVotes = poll.totalVotes;

    const data = {
        labels: poll.options.map(opt => opt.text),
        datasets: [
            {
                label: '# of Votes',
                data: poll.options.map(opt => opt.votes),
                backgroundColor: [
                    'rgba(139, 92, 246, 0.6)',
                    'rgba(236, 72, 153, 0.6)',
                    'rgba(6, 182, 212, 0.6)',
                    'rgba(245, 158, 11, 0.6)',
                    'rgba(16, 185, 129, 0.6)',
                    'rgba(99, 102, 241, 0.6)',
                ],
                borderColor: [
                    'rgba(139, 92, 246, 1)',
                    'rgba(236, 72, 153, 1)',
                    'rgba(6, 182, 212, 1)',
                    'rgba(245, 158, 11, 1)',
                    'rgba(16, 185, 129, 1)',
                    'rgba(99, 102, 241, 1)',
                ],
                borderWidth: 1,
            },
        ],
    };

    const options = {
        responsive: true,
        plugins: {
            legend: {
                position: 'bottom',
                labels: { color: '#94a3b8' }
            },
            title: {
                display: false,
            },
        },
        scales: {
            y: {
                display: false // Hide Y axis for cleaner look in Pie, but useful for Bar
            }
        }
    };

    const barOptions = {
        responsive: true,
        plugins: {
            legend: { display: false },
        },
        scales: {
            y: {
                beginAtZero: true,
                grid: { color: 'rgba(255, 255, 255, 0.1)' },
                ticks: { color: '#94a3b8', stepSize: 1 }
            },
            x: {
                grid: { display: false },
                ticks: { color: '#94a3b8' }
            }
        }
    };

    const copyLink = () => {
        const url = `${window.location.origin}/poll/${poll.id}`;
        navigator.clipboard.writeText(url);
        alert('Link copied to clipboard!');
    };

    return (
        <div className="container" style={{ maxWidth: '1000px' }}>
            <div className="flex justify-between items-center mb-8 animate-fade-in">
                <h2 className="text-gradient" style={{ fontSize: '2rem' }}>Results</h2>
                <div className="flex gap-4">
                    <Button variant="secondary" onClick={copyLink}>
                        <Share2 size={18} /> Share
                    </Button>
                    <Link to="/">
                        <Button variant="ghost">
                            <Home size={18} /> Home
                        </Button>
                    </Link>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <Card className="animate-slide-in delay-100">
                    <h3 style={{ marginBottom: '1.5rem', textAlign: 'center' }}>Vote Distribution</h3>
                    <div style={{ height: '300px', display: 'flex', justifyContent: 'center' }}>
                        <Pie data={data} options={options} />
                    </div>
                </Card>

                <Card className="animate-slide-in delay-200">
                    <h3 style={{ marginBottom: '1.5rem', textAlign: 'center' }}>Vote Count</h3>
                    <div style={{ height: '300px' }}>
                        <Bar data={data} options={barOptions} />
                    </div>
                </Card>
            </div>

            <Card className="mt-8 animate-slide-in delay-300">
                <h3 style={{ marginBottom: '1.5rem' }}>Detailed Breakdown</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {poll.options.map((opt, i) => {
                        const percentage = totalVotes === 0 ? 0 : Math.round((opt.votes / totalVotes) * 100);
                        return (
                            <div key={opt.id}>
                                <div className="flex justify-between mb-2">
                                    <span>{opt.text}</span>
                                    <span className="text-muted">{opt.votes} votes ({percentage}%)</span>
                                </div>
                                <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', overflow: 'hidden' }}>
                                    <div style={{
                                        width: `${percentage}%`,
                                        height: '100%',
                                        background: data.datasets[0].backgroundColor[i % 6],
                                        transition: 'width 1s ease-out'
                                    }} />
                                </div>
                            </div>
                        );
                    })}
                </div>
                <div className="mt-6 pt-6 border-t border-white/10 text-center text-muted">
                    Total Votes: <span className="text-white font-bold">{totalVotes}</span>
                </div>
            </Card>
        </div>
    );
};

export default Results;
