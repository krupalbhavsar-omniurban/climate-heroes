# Climate Heroes Game - Source Code

## Issues Identified

### Module 1 Quiz Navigation Issues:
1. Question counter shows "Question 4 of 3" - check displayQuestion() method
2. Missing Submit button on last question - check updateQuizNavigation() method  
3. Previous answers persist when restarting quiz - check resetQuizState() method

### Module 2 Drag & Drop Issues:
1. Drag and drop not working - check setupDragDropEvents() method
2. Event listeners may not be properly attached
3. HTML5 drag API implementation issues

## Key Methods to Review:

### Quiz System:
- `displayQuestion()` - line ~580 - Question counter logic
- `updateQuizNavigation()` - line ~640 - Button visibility logic  
- `resetQuizState()` - line ~520 - State reset logic
- `nextQuestion()`, `previousQuestion()` - Navigation methods

### Drag & Drop System:
- `setupDragDropEvents()` - line ~800 - Event listener attachment
- `handleDrop()` - line ~900 - Drop handling logic
- `startDragDropActivity()` - line ~750 - Activity initialization

## Testing Steps:

1. Module 1: Complete quiz and check navigation buttons
2. Module 2: Test drag and drop functionality
3. Check state persistence and reset behavior

## Browser Console:
The code includes console.log statements for debugging. Open browser developer tools to see detailed logs.
