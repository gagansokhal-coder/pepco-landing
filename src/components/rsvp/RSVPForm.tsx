import { useState, FormEvent, ChangeEvent } from 'react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db } from '../../firebase/config';
import Button from '../ui/Button';

const branches = [
  'CSE - Computer Science Engineering',
  'DSE - Data Science Engineering',
  'MAC - Mathematics and Computing',
  'IT - Information Technology',
  'ECE - Electronics & Communication Engineering',
  'EE - Electrical Engineering',
  'ME - Mechanical Engineering',
  'CE - Civil Engineering',
  'ICE - Instrumentation & Control Engineering',
  'CHE - Chemical Engineering',
  'TT - Textile Technology',
  'BT - Biotechnology',
  'Other'
];

const years = ['1st Year', '2nd Year', '3rd Year', '4th Year', 'Other'];

interface FormData {
  name: string;
  email: string;
  rollNo: string;
  yearBranch: string;
  githubUrl: string;
  linkedinUrl: string;
}

const RSVPForm = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    rollNo: '',
    yearBranch: '',
    githubUrl: '',
    linkedinUrl: '',
  });

  const [customYearBranch, setCustomYearBranch] = useState('');
  const [selectedYear, setSelectedYear] = useState('');
  const [selectedBranch, setSelectedBranch] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const inputClasses = 'w-full px-4 py-3 bg-surface-800/60 border border-surface-600/40 rounded-xl text-surface-100 placeholder-surface-500 focus:outline-none focus:border-brand-500/60 focus:ring-1 focus:ring-brand-500/30 transition-all duration-300';
  const labelClasses = 'block text-sm font-medium text-surface-300 mb-2';

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prevData => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleYearChange = (e: ChangeEvent<HTMLSelectElement>) => {
    setSelectedYear(e.target.value);
    updateYearBranch(e.target.value, selectedBranch);
  };

  const handleBranchChange = (e: ChangeEvent<HTMLSelectElement>) => {
    setSelectedBranch(e.target.value);
    updateYearBranch(selectedYear, e.target.value);
  };

  const updateYearBranch = (year: string, branch: string) => {
    if (year === 'Other' || branch === 'Other') {
      setFormData(prevData => ({
        ...prevData,
        yearBranch: customYearBranch,
      }));
    } else if (year && branch) {
      setFormData(prevData => ({
        ...prevData,
        yearBranch: `${year} ${branch}`,
      }));
    }
  };

  const handleCustomYearBranchChange = (e: ChangeEvent<HTMLInputElement>) => {
    setCustomYearBranch(e.target.value);
    setFormData(prevData => ({
      ...prevData,
      yearBranch: e.target.value,
    }));
  };

  const validateForm = (): boolean => {
    if (!formData.name.trim()) {
      setErrorMessage('Please enter your name');
      return false;
    }
    if (!formData.email.trim()) {
      setErrorMessage('Please enter your email');
      return false;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setErrorMessage('Please enter a valid email address');
      return false;
    }
    if (!formData.rollNo.trim()) {
      setErrorMessage('Please enter your roll number');
      return false;
    }
    if (!formData.yearBranch.trim()) {
      setErrorMessage('Please select or enter your year and branch');
      return false;
    }
    if (!formData.githubUrl.trim()) {
      setErrorMessage('Please enter your GitHub profile URL');
      return false;
    }
    if (!formData.githubUrl.includes('github.com')) {
      setErrorMessage('Please enter a valid GitHub URL');
      return false;
    }
    if (!formData.linkedinUrl.trim()) {
      setErrorMessage('Please enter your LinkedIn profile URL');
      return false;
    }
    if (!formData.linkedinUrl.includes('linkedin.com')) {
      setErrorMessage('Please enter a valid LinkedIn URL');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    setSubmitStatus('idle');
    setErrorMessage('');

    try {
      const rsvpData = {
        name: formData.name,
        email: formData.email,
        rollNo: formData.rollNo,
        yearBranch: formData.yearBranch,
        githubUrl: formData.githubUrl,
        linkedinUrl: formData.linkedinUrl,
        timestamp: serverTimestamp(),
      };

      await addDoc(collection(db, 'rsvps_workshop1'), rsvpData);

      setFormData({
        name: '',
        email: '',
        rollNo: '',
        yearBranch: '',
        githubUrl: '',
        linkedinUrl: '',
      });
      setSelectedYear('');
      setSelectedBranch('');
      setCustomYearBranch('');
      setSubmitStatus('success');
    } catch (error) {
      console.error('Error submitting RSVP:', error);
      setSubmitStatus('error');
      setErrorMessage('Failed to submit RSVP. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitStatus === 'success') {
    return (
      <div className="text-center py-8">
        <div className="w-16 h-16 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center mx-auto mb-4">
          <span className="text-3xl">✓</span>
        </div>
        <h3 className="font-heading text-2xl font-bold text-surface-100 mb-3">Registration Complete!</h3>
        <p className="text-surface-400 mb-6 max-w-md mx-auto">
          You're registered for the Mathematics for AI/ML workshop.
          Join our Discord for updates and session links.
        </p>
        <Button href="#community" variant="secondary">
          Join Community
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Name */}
      <div>
        <label htmlFor="name" className={labelClasses}>
          Name <span className="text-rose-400">*</span>
        </label>
        <input
          type="text"
          id="name"
          name="name"
          required
          value={formData.name}
          onChange={handleInputChange}
          className={inputClasses}
          placeholder="Your full name"
        />
      </div>

      {/* Email */}
      <div>
        <label htmlFor="email" className={labelClasses}>
          Email <span className="text-rose-400">*</span>
        </label>
        <input
          type="email"
          id="email"
          name="email"
          required
          value={formData.email}
          onChange={handleInputChange}
          className={inputClasses}
          placeholder="Your email address"
        />
      </div>

      {/* Roll Number */}
      <div>
        <label htmlFor="rollNo" className={labelClasses}>
          Roll Number <span className="text-rose-400">*</span>
        </label>
        <input
          type="text"
          id="rollNo"
          name="rollNo"
          required
          value={formData.rollNo}
          onChange={handleInputChange}
          className={inputClasses}
          placeholder="Your roll number"
        />
      </div>

      {/* Year & Branch */}
      <div>
        <label className={labelClasses}>
          Year & Branch <span className="text-rose-400">*</span>
        </label>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-2">
          <select
            value={selectedYear}
            onChange={handleYearChange}
            className={inputClasses}
          >
            <option value="">Select Year</option>
            {years.map(year => (
              <option key={year} value={year}>{year}</option>
            ))}
          </select>
          <select
            value={selectedBranch}
            onChange={handleBranchChange}
            className={inputClasses}
          >
            <option value="">Select Branch</option>
            {branches.map(branch => (
              <option key={branch} value={branch}>{branch}</option>
            ))}
          </select>
        </div>
        {(selectedYear === 'Other' || selectedBranch === 'Other') && (
          <input
            type="text"
            value={customYearBranch}
            onChange={handleCustomYearBranchChange}
            className={`${inputClasses} mt-2`}
            placeholder="Please specify your year and branch"
          />
        )}
      </div>

      {/* GitHub URL */}
      <div>
        <label htmlFor="githubUrl" className={labelClasses}>
          GitHub Profile URL <span className="text-rose-400">*</span>
        </label>
        <input
          type="url"
          id="githubUrl"
          name="githubUrl"
          required
          value={formData.githubUrl}
          onChange={handleInputChange}
          className={inputClasses}
          placeholder="https://github.com/yourusername"
        />
      </div>

      {/* LinkedIn URL */}
      <div>
        <label htmlFor="linkedinUrl" className={labelClasses}>
          LinkedIn Profile URL <span className="text-rose-400">*</span>
        </label>
        <input
          type="url"
          id="linkedinUrl"
          name="linkedinUrl"
          required
          value={formData.linkedinUrl}
          onChange={handleInputChange}
          className={inputClasses}
          placeholder="https://linkedin.com/in/yourusername"
        />
      </div>

      {/* Error Message */}
      {errorMessage && (
        <div className="px-4 py-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-sm">
          {errorMessage}
        </div>
      )}

      {/* Submit */}
      <Button
        type="submit"
        className="w-full py-4"
        disabled={isSubmitting}
      >
        {isSubmitting ? 'Registering...' : 'Register Now'}
      </Button>

      {submitStatus === 'error' && !errorMessage && (
        <div className="px-4 py-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-sm">
          Something went wrong. Please try again.
        </div>
      )}
    </form>
  );
};

export default RSVPForm;