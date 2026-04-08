require('dotenv').config();
const mongoose = require('mongoose');
const Category = require('./models/Category');
const Exercise = require('./models/Exercise');
const connectDB = require('./config/db');

const seedData = async () => {
  try {
    await connectDB();

    // Clear existing data (optional, but good for resetting)
    await Category.deleteMany();
    await Exercise.deleteMany();

    // Insert Categories
    const categoriesData = [
      { name: 'Abs' },
      { name: 'Back' },
      { name: 'Biceps' },
      { name: 'Triceps' },
      { name: 'Shoulders' },
      { name: 'Chest' },
      { name: 'Legs' },
      { name: 'Calves' },
      { name: 'Forearms' },
      { name: 'Glutes' },
      { name: 'Cardio' },
      { name: 'Full Body' },
      { name: 'Stretching' }
    ];

    const createdCategories = await Category.insertMany(categoriesData);
    console.log('Categories Inserted!');

    // Map categories for easier lookup
    const categoryMap = {};
    createdCategories.forEach(cat => {
      categoryMap[cat.name] = cat._id;
    });

    // Mass insert exercises
    const allExercises = [];

    // --- ABS ---
    if (categoryMap['Abs']) {
      allExercises.push(
        { name: 'Crunches', level: 'Beginner', duration: 8, category: categoryMap['Abs'] },
        { name: 'Reverse Crunch', level: 'Intermediate', duration: 11, category: categoryMap['Abs'] },
        { name: 'Bicycle Crunch', level: 'Advanced', duration: 14, category: categoryMap['Abs'] },
        { name: 'Leg Raise', level: 'Beginner', duration: 17, category: categoryMap['Abs'] },
        { name: 'Hanging Knee Raise', level: 'Intermediate', duration: 20, category: categoryMap['Abs'] },
        { name: 'Russian Twist', level: 'Advanced', duration: 8, category: categoryMap['Abs'] },
        { name: 'Cross Crunches', level: 'Intermediate', duration: 10, category: categoryMap['Abs'] }
      );
    }

    // --- CHEST ---
    if (categoryMap['Chest']) {
      allExercises.push(
        { name: 'Push Ups', level: 'Beginner', duration: 10, category: categoryMap['Chest'] },
        { name: 'Bench Press', level: 'Intermediate', duration: 15, category: categoryMap['Chest'] },
        { name: 'Incline Dumbbell Press', level: 'Intermediate', duration: 15, category: categoryMap['Chest'] },
        { name: 'Cable Crossovers', level: 'Intermediate', duration: 12, category: categoryMap['Chest'] },
        { name: 'Decline Bench Press', level: 'Advanced', duration: 10, category: categoryMap['Chest'] }
      );
    }

    // --- BICEPS ---
    if (categoryMap['Biceps']) {
      allExercises.push(
        { name: 'Dumbbell Curls', level: 'Beginner', duration: 12, category: categoryMap['Biceps'] },
        { name: 'Barbell Curls', level: 'Intermediate', duration: 15, category: categoryMap['Biceps'] },
        { name: 'Crossbody Hammer Curls', level: 'Intermediate', duration: 10, category: categoryMap['Biceps'] },
        { name: 'Preacher Curls', level: 'Advanced', duration: 12, category: categoryMap['Biceps'] },
        // Added specifically to match "cr" search and Intermediate level
        { name: 'Cross Curls', level: 'Intermediate', duration: 8, category: categoryMap['Biceps'] },
        { name: 'Crazy 8 Curls', level: 'Intermediate', duration: 10, category: categoryMap['Biceps'] },
        { name: 'Cable Cross Curls', level: 'Intermediate', duration: 12, category: categoryMap['Biceps'] },
        { name: 'Crescent Dumbbell Curls', level: 'Intermediate', duration: 14, category: categoryMap['Biceps'] }
      );
    }

    // --- LEGS ---
    if (categoryMap['Legs']) {
      allExercises.push(
        { name: 'Squats', level: 'Beginner', duration: 15, category: categoryMap['Legs'] },
        { name: 'Leg Press', level: 'Intermediate', duration: 12, category: categoryMap['Legs'] },
        { name: 'Crab Walks', level: 'Intermediate', duration: 10, category: categoryMap['Legs'] },
        { name: 'Bulgarian Split Squats', level: 'Advanced', duration: 14, category: categoryMap['Legs'] }
      );
    }

    // --- BACK ---
    if (categoryMap['Back']) {
      allExercises.push(
        { name: 'Pull Ups', level: 'Intermediate', duration: 15, category: categoryMap['Back'] },
        { name: 'Deadlift', level: 'Advanced', duration: 20, category: categoryMap['Back'] },
        { name: 'Lat Pulldown', level: 'Beginner', duration: 10, category: categoryMap['Back'] },
        { name: 'Cable Rows', level: 'Intermediate', duration: 12, category: categoryMap['Back'] },
        { name: 'Cross-Body Row', level: 'Intermediate', duration: 10, category: categoryMap['Back'] }
      );
    }

    // --- TRICEPS ---
    if (categoryMap['Triceps']) {
      allExercises.push(
        { name: 'Tricep Pushdown', level: 'Beginner', duration: 10, category: categoryMap['Triceps'] },
        { name: 'Cross Cable Tricep Extension', level: 'Intermediate', duration: 12, category: categoryMap['Triceps'] }
      );
    }

    // --- SHOULDERS ---
    if (categoryMap['Shoulders']) {
      allExercises.push(
        { name: 'Overhead Press', level: 'Intermediate', duration: 15, category: categoryMap['Shoulders'] },
        { name: 'Cross-body Front Raises', level: 'Intermediate', duration: 10, category: categoryMap['Shoulders'] }
      );
    }

    // --- CALVES ---
    if (categoryMap['Calves']) {
      allExercises.push(
        { name: 'Standing Calf Raise', level: 'Beginner', duration: 10, category: categoryMap['Calves'] },
        { name: 'Cross Leg Calf Raises', level: 'Intermediate', duration: 12, category: categoryMap['Calves'] }
      );
    }

    // --- FOREARMS ---
    if (categoryMap['Forearms']) {
      allExercises.push(
        { name: 'Wrist Curls', level: 'Beginner', duration: 8, category: categoryMap['Forearms'] },
        { name: 'Crush Grippers', level: 'Intermediate', duration: 10, category: categoryMap['Forearms'] }
      );
    }

    // --- GLUTES ---
    if (categoryMap['Glutes']) {
      allExercises.push(
        { name: 'Hip Thrust', level: 'Intermediate', duration: 15, category: categoryMap['Glutes'] },
        { name: 'Crab Bridges', level: 'Intermediate', duration: 12, category: categoryMap['Glutes'] }
      );
    }

    // --- CARDIO ---
    if (categoryMap['Cardio']) {
      allExercises.push(
        { name: 'Treadmill Running', level: 'Beginner', duration: 30, category: categoryMap['Cardio'] },
        { name: 'Cross Trainer / Elliptical', level: 'Intermediate', duration: 25, category: categoryMap['Cardio'] }
      );
    }

    // --- FULL BODY ---
    if (categoryMap['Full Body']) {
      allExercises.push(
        { name: 'Burpees', level: 'Advanced', duration: 15, category: categoryMap['Full Body'] },
        { name: 'Crossfit Thrusters', level: 'Intermediate', duration: 20, category: categoryMap['Full Body'] }
      );
    }

    // --- STRETCHING ---
    if (categoryMap['Stretching']) {
      allExercises.push(
        { name: 'Toe Touches', level: 'Beginner', duration: 5, category: categoryMap['Stretching'] },
        { name: 'Cross-body Arm Stretch', level: 'Intermediate', duration: 8, category: categoryMap['Stretching'] }
      );
    }

    if (allExercises.length > 0) {
      await Exercise.insertMany(allExercises);
      console.log(`${allExercises.length} Exercises Inserted across different categories!`);
    }

    console.log('Data seeding completed successfully.');
    process.exit();
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedData();
