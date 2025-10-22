const User = require('../models/User');
const Resource = require('../models/Resource');

// Seed initial data
const seedDatabase = async () => {
  try {
    console.log('Seeding database...');

    // Check if data already exists
    const userCount = await User.countDocuments();
    if (userCount > 0) {
      console.log('Database already seeded, skipping...');
      return;
    }

    // Create sample tutors
    const tutors = [
      {
        email: 'sarah.johnson@example.com',
        password: 'password123',
        name: 'Dr. Sarah Johnson',
        role: 'tutor',
        bio: 'PhD in Mathematics with 5 years of online tutoring experience. Specializing in calculus, algebra, and physics.',
        subjects: ['Mathematics', 'Physics'],
        hourlyRate: 45,
        experience: '5+ years',
        location: 'New York, NY',
        education: 'PhD Mathematics - MIT',
        availability: 'Mon-Fri: 2PM-8PM',
        rating: 4.9,
        reviewCount: 127
      },
      {
        email: 'michael.chen@example.com',
        password: 'password123',
        name: 'Prof. Michael Chen',
        role: 'tutor',
        bio: 'Chemistry professor with passion for making complex concepts simple and engaging for students.',
        subjects: ['Chemistry', 'Biology'],
        hourlyRate: 40,
        experience: '3+ years',
        location: 'Los Angeles, CA',
        education: 'MS Chemistry - UCLA',
        availability: 'Tue-Thu: 6PM-10PM',
        rating: 4.8,
        reviewCount: 89
      },
      {
        email: 'emma.rodriguez@example.com',
        password: 'password123',
        name: 'Emma Rodriguez',
        role: 'tutor',
        bio: 'English Literature graduate with expertise in essay writing, grammar, and historical analysis.',
        subjects: ['English', 'History'],
        hourlyRate: 35,
        experience: '4+ years',
        location: 'Chicago, IL',
        education: 'BA English Literature - Northwestern',
        availability: 'Mon-Wed-Fri: 4PM-9PM',
        rating: 4.7,
        reviewCount: 156
      }
    ];

    // Create sample students
    const students = [
      {
        email: 'alex.rivera@example.com',
        password: 'password123',
        name: 'Alex Rivera',
        role: 'student',
        subjects: ['Mathematics', 'Physics'],
        grade: '12th Grade',
        goals: 'Preparing for college entrance exams',
        location: 'Boston, MA'
      },
      {
        email: 'sophia.williams@example.com',
        password: 'password123',
        name: 'Sophia Williams',
        role: 'student',
        subjects: ['English', 'History'],
        grade: '10th Grade',
        goals: 'Improving essay writing skills',
        location: 'Seattle, WA'
      },
      {
        email: 'james.kim@example.com',
        password: 'password123',
        name: 'James Kim',
        role: 'student',
        subjects: ['Chemistry', 'Biology'],
        grade: '11th Grade',
        goals: 'Understanding organic chemistry concepts',
        location: 'Austin, TX'
      }
    ];

    // Create users
    const createdTutors = await User.insertMany(tutors);
    const createdStudents = await User.insertMany(students);

    console.log(`Created ${createdTutors.length} tutors and ${createdStudents.length} students`);

    // Create sample resources
    const resources = [
      {
        title: 'Calculus Fundamentals',
        description: 'A comprehensive guide to calculus basics including limits, derivatives, and integrals.',
        type: 'document',
        subject: 'Mathematics',
        grade: '12th Grade',
        difficulty: 'intermediate',
        url: 'https://example.com/calculus-fundamentals.pdf',
        uploadedBy: createdTutors[0]._id,
        tags: ['calculus', 'derivatives', 'integrals', 'limits'],
        rating: 4.5,
        reviewCount: 23,
        downloads: 156,
        views: 342,
        isApproved: true
      },
      {
        title: 'Chemistry Lab Safety',
        description: 'Essential safety guidelines for chemistry laboratory work.',
        type: 'video',
        subject: 'Chemistry',
        grade: '10th Grade',
        difficulty: 'beginner',
        url: 'https://example.com/chemistry-safety.mp4',
        uploadedBy: createdTutors[1]._id,
        tags: ['safety', 'laboratory', 'chemistry'],
        rating: 4.8,
        reviewCount: 15,
        downloads: 89,
        views: 234,
        isApproved: true
      },
      {
        title: 'Essay Writing Techniques',
        description: 'Advanced techniques for writing compelling essays and research papers.',
        type: 'document',
        subject: 'English',
        grade: '11th Grade',
        difficulty: 'advanced',
        url: 'https://example.com/essay-techniques.pdf',
        uploadedBy: createdTutors[2]._id,
        tags: ['essay', 'writing', 'research', 'academic'],
        rating: 4.6,
        reviewCount: 31,
        downloads: 203,
        views: 456,
        isApproved: true
      },
      {
        title: 'Physics Problem Solving',
        description: 'Step-by-step approach to solving complex physics problems.',
        type: 'quiz',
        subject: 'Physics',
        grade: '12th Grade',
        difficulty: 'intermediate',
        url: 'https://example.com/physics-problems',
        uploadedBy: createdTutors[0]._id,
        tags: ['physics', 'problem-solving', 'mechanics'],
        rating: 4.4,
        reviewCount: 18,
        downloads: 134,
        views: 289,
        isApproved: true
      }
    ];

    const createdResources = await Resource.insertMany(resources);
    console.log(`Created ${createdResources.length} resources`);

    console.log('Database seeding completed successfully!');

  } catch (error) {
    console.error('Error seeding database:', error);
  }
};

// Clear all data (for testing)
const clearDatabase = async () => {
  try {
    await User.deleteMany({});
    await Resource.deleteMany({});
    console.log('Database cleared successfully!');
  } catch (error) {
    console.error('Error clearing database:', error);
  }
};

module.exports = {
  seedDatabase,
  clearDatabase
}; 