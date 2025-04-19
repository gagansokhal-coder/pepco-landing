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
    
    if (!validateForm()) {
      return;
    }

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
      <div className="border-3 border-black p-8 bg-white shadow-brutal text-center">
        <div className="text-4xl mb-4">✅</div>
        <h3 className="text-2xl font-bold mb-4">Thanks for RSVPing!</h3>
        <p className="text-lg mb-6">
          We've received your registration for the Math for AI/ML workshop. 
          Check Discord for updates and more details about the event.
        </p>
        <Button 
          href="#connect" 
          variant="primary"
        >
          Connect With Us
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="border-3 border-black p-6 shadow-brutal bg-white">
      <div className="space-y-6">
        {/* Name Field */}
        <div>
          <label htmlFor="name" className="block font-bold mb-2">
            Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="name"
            name="name"
            required
            value={formData.name}
            onChange={handleInputChange}
            className="w-full p-3 border-3 border-black focus:border-primary focus:outline-none"
            placeholder="Your full name"
          />
        </div>

        {/* Email Field */}
        <div>
          <label htmlFor="email" className="block font-bold mb-2">
            Email <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            value={formData.email}
            onChange={handleInputChange}
            className="w-full p-3 border-3 border-black focus:border-primary focus:outline-none"
            placeholder="Your email address"
          />
        </div>

        {/* Roll Number Field */}
        <div>
          <label htmlFor="rollNo" className="block font-bold mb-2">
            Roll Number <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="rollNo"
            name="rollNo"
            required
            value={formData.rollNo}
            onChange={handleInputChange}
            className="w-full p-3 border-3 border-black focus:border-primary focus:outline-none"
            placeholder="Your roll number"
          />
        </div>

        {/* Year & Branch Field */}
        <div>
          <label className="block font-bold mb-2">
            Year & Branch <span className="text-red-500">*</span>
          </label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-2">
            <select 
              value={selectedYear}
              onChange={handleYearChange}
              className="p-3 border-3 border-black focus:border-primary focus:outline-none"
            >
              <option value="">Select Year</option>
              {years.map(year => (
                <option key={year} value={year}>{year}</option>
              ))}
            </select>
            
            <select 
              value={selectedBranch}
              onChange={handleBranchChange}
              className="p-3 border-3 border-black focus:border-primary focus:outline-none"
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
              className="w-full p-3 mt-2 border-3 border-black focus:border-primary focus:outline-none"
              placeholder="Please specify your year and branch"
            />
          )}
        </div>

        {/* GitHub URL Field */}
        <div>
          <label htmlFor="githubUrl" className="block font-bold mb-2">
            GitHub Profile URL <span className="text-red-500">*</span>
          </label>
          <input
            type="url"
            id="githubUrl"
            name="githubUrl"
            required
            value={formData.githubUrl}
            onChange={handleInputChange}
            className="w-full p-3 border-3 border-black focus:border-primary focus:outline-none"
            placeholder="https://github.com/yourusername"
          />
        </div>

        {/* LinkedIn URL Field */}
        <div>
          <label htmlFor="linkedinUrl" className="block font-bold mb-2">
            LinkedIn Profile URL <span className="text-red-500">*</span>
          </label>
          <input
            type="url"
            id="linkedinUrl"
            name="linkedinUrl"
            required
            value={formData.linkedinUrl}
            onChange={handleInputChange}
            className="w-full p-3 border-3 border-black focus:border-primary focus:outline-none"
            placeholder="https://linkedin.com/in/yourusername"
          />
        </div>

        {/* Error Message */}
        {errorMessage && (
          <div className="p-3 border-3 border-red-500 bg-red-50 text-red-500">
            {errorMessage}
          </div>
        )}

        {/* Submit Button */}
        <div>
          <Button
            type="submit"
            className="w-full py-4"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Submitting...' : 'RSVP Now'}
          </Button>
        </div>

        {submitStatus === 'error' && !errorMessage && (
          <div className="p-3 border-3 border-red-500 bg-red-50 text-red-500">
            Something went wrong. Please try again.
          </div>
        )}
      </div>
    </form>
  );
};

export default RSVPForm;