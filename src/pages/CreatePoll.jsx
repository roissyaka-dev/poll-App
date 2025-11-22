import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Trash2, ArrowRight } from 'lucide-react';
import { usePoll } from '../context/PollContext';
import Button from '../components/Button';
import Input from '../components/Input';
import Card from '../components/Card';

const CreatePoll = () => {
    const navigate = useNavigate();
    const { createPoll } = usePoll();
    const [question, setQuestion] = useState('');
    const [options, setOptions] = useState(['', '']);
    const [errors, setErrors] = useState({});

    const handleOptionChange = (index, value) => {
        const newOptions = [...options];
        newOptions[index] = value;
        setOptions(newOptions);
    };

    const addOption = () => {
        setOptions([...options, '']);
    };

    const removeOption = (index) => {
        if (options.length <= 2) return;
        const newOptions = options.filter((_, i) => i !== index);
        setOptions(newOptions);
    };

    const validate = () => {
        const newErrors = {};
        if (!question.trim()) newErrors.question = 'Question is required';
        if (options.some(opt => !opt.trim())) newErrors.options = 'All options must be filled';
        if (options.length < 2) newErrors.options = 'At least 2 options are required';
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!validate()) return;

        const pollId = createPoll(question, options);
        navigate(`/poll/${pollId}`);
    };

    return (
        <div className="container" style={{ maxWidth: '800px' }}>
            <Card className="animate-fade-in">
                <h2 className="text-gradient" style={{ fontSize: '2rem', marginBottom: '2rem', textAlign: 'center' }}>Create a New Poll</h2>

                <form onSubmit={handleSubmit}>
                    <Input
                        label="Question"
                        placeholder="What would you like to ask?"
                        value={question}
                        onChange={(e) => setQuestion(e.target.value)}
                        error={errors.question}
                        autoFocus
                    />

                    <div style={{ marginTop: '2rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Options</label>
                        {options.map((option, index) => (
                            <div key={index} style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem' }} className="animate-slide-in">
                                <Input
                                    placeholder={`Option ${index + 1}`}
                                    value={option}
                                    onChange={(e) => handleOptionChange(index, e.target.value)}
                                    style={{ marginBottom: 0 }}
                                />
                                {options.length > 2 && (
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        onClick={() => removeOption(index)}
                                        style={{ padding: '0.5rem', color: '#ef4444' }}
                                    >
                                        <Trash2 size={20} />
                                    </Button>
                                )}
                            </div>
                        ))}
                        {errors.options && <p style={{ color: '#ef4444', fontSize: '0.8rem', marginTop: '0.5rem' }}>{errors.options}</p>}
                    </div>

                    <div style={{ marginTop: '1rem' }}>
                        <Button type="button" variant="secondary" onClick={addOption} style={{ width: '100%' }}>
                            <Plus size={20} /> Add Option
                        </Button>
                    </div>

                    <div style={{ marginTop: '3rem', display: 'flex', justifyContent: 'flex-end' }}>
                        <Button type="submit" variant="primary" style={{ width: '100%', padding: '1rem' }}>
                            Create Poll <ArrowRight size={20} />
                        </Button>
                    </div>
                </form>
            </Card>
        </div>
    );
};

export default CreatePoll;
