// Global variables
const classes = [
    'Form 1 Blue', 'Form 1 White',
    'Form 2 Blue', 'Form 2 White',
    'Form 3 Blue', 'Form 3 White',
    'Form 4 Blue', 'Form 4 White'
  ];
  
  // Generate time slots (8:00 AM to 4:00 PM, 40 minutes each)
  function generateTimeSlots() {
    const slots = [];
    let startHour = 8;
    let startMinute = 0;
    const lessonDuration = 40;
    const endHour = 16; // 4:00 PM
  
    while (startHour < endHour || (startHour === endHour && startMinute === 0)) {
      const endTime = addMinutes(startHour, startMinute, lessonDuration);
      const startTimeStr = formatTime(startHour, startMinute);
      const endTimeStr = formatTime(endTime.hour, endTime.minute);
  
      slots.push({
        id: `slot-${startHour}-${startMinute}`,
        start: startTimeStr,
        end: endTimeStr,
        startHour: startHour,
        startMinute: startMinute
      });
      
      // Move to next slot (40 min lesson + 10 min break = 50 min total)
      const nextTime = addMinutes(startHour, startMinute, lessonDuration + 10);
      startHour = nextTime.hour;
      startMinute = nextTime.minute;