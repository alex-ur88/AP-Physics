"use strict";

window.VECTORLAB_QUESTIONS = [
  {
    id: "q1", topic: "1.1", prompt: "A student walks 6 m east and then 10 m west. Let east be positive. Which result is correct?",
    options: [
      { id: "a", text: "Distance = −4 m; displacement = 16 m", feedback: "Distance is a nonnegative path length; it cannot be −4 m." },
      { id: "b", text: "Distance = 16 m; displacement = −4 m", feedback: "Correct. Add path lengths for distance and signed changes for displacement." },
      { id: "c", text: "Distance = 4 m; displacement = −16 m", feedback: "Four meters is the magnitude of the displacement, not the distance traveled." },
      { id: "d", text: "Distance = 16 m; displacement = +4 m", feedback: "The student finishes west of the start, so the displacement is negative." },
    ], correct: "b", explanation: "Distance = 6 + 10 = 16 m. Displacement = +6 − 10 = −4 m."
  },
  {
    id: "q2", topic: "1.1", prompt: "A cart has velocity component vₓ = −7.5 m/s. Which statement is correct?",
    options: [
      { id: "a", text: "Its speed is −7.5 m/s.", feedback: "Speed is the nonnegative magnitude of velocity." },
      { id: "b", text: "Its speed is 7.5 m/s, and it moves in the negative x-direction.", feedback: "Correct. The magnitude gives speed; the sign gives direction." },
      { id: "c", text: "Its speed is 7.5 m/s, and it moves in the positive x-direction.", feedback: "A negative velocity component indicates the negative x-direction." },
      { id: "d", text: "It is momentarily at rest.", feedback: "Only zero velocity represents rest." },
    ], correct: "b", explanation: "|vₓ| = 7.5 m/s, while the minus sign specifies the negative x-direction."
  },
  {
    id: "q3", topic: "1.1", prompt: "Three successive displacement components are +12 m, −5 m, and −4 m. What is their resultant?",
    options: [
      { id: "a", text: "+21 m", feedback: "This adds magnitudes and ignores direction." },
      { id: "b", text: "+3 m", feedback: "Correct. Signed components add algebraically." },
      { id: "c", text: "−3 m", feedback: "The positive displacement is larger than the two negative displacements combined." },
      { id: "d", text: "−21 m", feedback: "Not every displacement points in the negative direction." },
    ], correct: "b", explanation: "+12 − 5 − 4 = +3 m."
  },
  {
    id: "q4", topic: "1.1", prompt: "At one instant, an object is at x = −3.0 m. Which statement must be true?",
    options: [
      { id: "a", text: "The object has traveled exactly 3.0 m.", feedback: "Position alone does not reveal path length." },
      { id: "b", text: "Its displacement since it began moving is −3.0 m.", feedback: "Displacement also requires the initial position." },
      { id: "c", text: "It is 3.0 m from the origin on the negative side.", feedback: "Correct. That is precisely what x = −3.0 m means." },
      { id: "d", text: "It is moving in the negative x-direction.", feedback: "Position does not determine the direction of velocity." },
    ], correct: "c", explanation: "A coordinate tells location relative to the chosen origin, not distance traveled or direction of motion."
  },
  {
    id: "q5", topic: "1.2", prompt: "An object is at x = −4 m when t = 2 s and at x = +8 m when t = 5 s. Its average velocity is:",
    options: [
      { id: "a", text: "+4 m/s", feedback: "Correct. Average velocity is displacement divided by elapsed time." },
      { id: "b", text: "−4 m/s", feedback: "This reverses the displacement direction." },
      { id: "c", text: "+12 m/s", feedback: "Twelve meters is the displacement, not the velocity." },
      { id: "d", text: "+2 m/s", feedback: "Use the 3 s interval, not either clock reading alone." },
    ], correct: "a", explanation: "Δx = 8 − (−4) = 12 m and Δt = 5 − 2 = 3 s, so v̄ = +4 m/s."
  },
  {
    id: "q6", topic: "1.2", prompt: "A runner completes one 400 m lap in 80 s, finishing at the starting point. Which pair gives (average speed, magnitude of average velocity)?",
    options: [
      { id: "a", text: "(5 m/s, 0 m/s)", feedback: "Correct. The runner covers distance but has zero net displacement." },
      { id: "b", text: "(0 m/s, 5 m/s)", feedback: "The definitions have been exchanged." },
      { id: "c", text: "(5 m/s, 5 m/s)", feedback: "Returning to the start makes average velocity zero." },
      { id: "d", text: "(0 m/s, 0 m/s)", feedback: "Average speed is nonzero because 400 m was traveled." },
    ], correct: "a", explanation: "Average speed = 400/80 = 5 m/s. Net displacement is zero, so average velocity is zero."
  },
  {
    id: "q7", topic: "1.2", prompt: "Velocity changes from −8 m/s to +4 m/s in 3 s. What is the average acceleration?",
    options: [
      { id: "a", text: "+4 m/s²", feedback: "Correct. The velocity change is positive even though the initial velocity is negative." },
      { id: "b", text: "−4 m/s²", feedback: "This reverses vᶠ − vᵢ." },
      { id: "c", text: "+12 m/s²", feedback: "Twelve meters per second is the velocity change; divide it by time." },
      { id: "d", text: "0 m/s²", feedback: "A direction reversal requires a change in velocity." },
    ], correct: "a", explanation: "ā = [4 − (−8)]/3 = +4 m/s²."
  },
  {
    id: "q8", topic: "1.2", prompt: "An object moves in the negative x-direction and slows down. Which signs are required at that instant?",
    options: [
      { id: "a", text: "vₓ < 0 and aₓ > 0", feedback: "Correct. Acceleration opposite the velocity reduces speed." },
      { id: "b", text: "vₓ < 0 and aₓ < 0", feedback: "Velocity and acceleration in the same negative direction would increase speed." },
      { id: "c", text: "vₓ > 0 and aₓ < 0", feedback: "This velocity points in the positive direction." },
      { id: "d", text: "vₓ > 0 and aₓ > 0", feedback: "Both quantities point in the positive direction." },
    ], correct: "a", explanation: "An object slows whenever acceleration points opposite its velocity."
  },
  {
    id: "q9", topic: "1.2", prompt: "A sensor measures x = 5.9601 m at t = 1.99 s and x = 6.0401 m at t = 2.01 s. What is the best estimate of velocity at t = 2.00 s?",
    options: [
      { id: "a", text: "0.040 m/s", feedback: "This does not divide the full displacement by the full time interval." },
      { id: "b", text: "2.00 m/s", feedback: "The interval from 1.99 s to 2.01 s lasts 0.02 s." },
      { id: "c", text: "4.00 m/s", feedback: "Correct. A short, symmetric interval gives a good instantaneous estimate." },
      { id: "d", text: "8.00 m/s", feedback: "This divides by 0.01 s instead of 0.02 s." },
    ], correct: "c", explanation: "v ≈ (6.0401 − 5.9601)/(2.01 − 1.99) = 0.0800/0.0200 = 4.00 m/s."
  },
  {
    id: "q10", topic: "1.3", prompt: "At one-second intervals, a cart is at x = 0, 2, 4, and 6 m. Which description fits?",
    options: [
      { id: "a", text: "vₓ = +2 m/s and aₓ = 0", feedback: "Correct. Equal positive displacements in equal times indicate constant positive velocity." },
      { id: "b", text: "vₓ = 0 and aₓ = +2 m/s²", feedback: "The cart’s position changes, so it is not at rest." },
      { id: "c", text: "Positive velocity increasing with time", feedback: "Increasing velocity would produce increasing spacing." },
      { id: "d", text: "vₓ = −2 m/s and aₓ = 0", feedback: "The positions increase, so motion is in the positive direction." },
    ], correct: "a", explanation: "The cart changes position by +2 m during every 1 s interval."
  },
  {
    id: "q11", topic: "1.3", prompt: "At one-second intervals, an object occupies x = 0, −1, −3, and −6 m. Which description is best?",
    options: [
      { id: "a", text: "It moves negative, slows down, and has positive acceleration.", feedback: "The spacings grow, so speed is increasing rather than decreasing." },
      { id: "b", text: "It moves negative, speeds up, and has negative acceleration.", feedback: "Correct. Successive displacements are −1 m, −2 m, and −3 m." },
      { id: "c", text: "It moves positive and speeds up.", feedback: "Position becomes more negative." },
      { id: "d", text: "It moves with constant negative velocity.", feedback: "Constant velocity would give equal spacing." },
    ], correct: "b", explanation: "The negative displacements grow in magnitude, so velocity is becoming more negative."
  },
  {
    id: "q12", topic: "1.3", prompt: "A position-versus-time graph is a straight line with a constant negative slope. What does it represent?",
    options: [
      { id: "a", text: "Constant negative velocity and zero acceleration", feedback: "Correct. Slope is velocity, and an unchanging slope means zero acceleration." },
      { id: "b", text: "Increasingly negative velocity and negative acceleration", feedback: "Increasingly negative velocity would make the position graph curve." },
      { id: "c", text: "Zero velocity and negative acceleration", feedback: "Zero velocity would produce a horizontal position graph." },
      { id: "d", text: "Constant positive velocity and zero acceleration", feedback: "Positive velocity requires a positive slope." },
    ], correct: "a", explanation: "On an x–t graph, the slope equals velocity. Constant slope means constant velocity and zero acceleration."
  },
  {
    id: "q13", topic: "1.3", prompt: "Velocity decreases linearly from +4 m/s at t = 0 to −2 m/s at t = 3 s. What is the displacement?",
    options: [
      { id: "a", text: "+3 m", feedback: "Correct. Displacement is the signed area under the graph." },
      { id: "b", text: "+5 m", feedback: "Five meters is total distance: 4 m forward and 1 m backward." },
      { id: "c", text: "+12 m", feedback: "This treats the initial velocity as constant." },
      { id: "d", text: "−6 m", feedback: "This treats the final velocity as constant." },
    ], correct: "a", explanation: "Δx = [(4 + (−2))/2](3) = +3 m. Equivalently, the signed areas are +4 m and −1 m."
  },
  {
    id: "q14", topic: "1.3", prompt: "An object starts with vₓ = −1 m/s. Its acceleration is +2 m/s² for 3 s and then −1 m/s² for 4 s. What is its final velocity?",
    options: [
      { id: "a", text: "+1 m/s", feedback: "Correct. Add the signed change in velocity to the initial velocity." },
      { id: "b", text: "+2 m/s", feedback: "This is the net change in velocity, not the final velocity." },
      { id: "c", text: "−5 m/s", feedback: "This ignores the first acceleration interval." },
      { id: "d", text: "+9 m/s", feedback: "This adds both area magnitudes and ignores the negative sign." },
    ], correct: "a", explanation: "Δv = (2)(3) + (−1)(4) = +2 m/s; therefore vᶠ = −1 + 2 = +1 m/s."
  },
  {
    id: "q15", topic: "1.3", prompt: "An object starts from rest and moves distance d > 0 with constant acceleration a > 0. Which expression gives the elapsed time?",
    options: [
      { id: "a", text: "d/a", feedback: "d/a has units of time squared." },
      { id: "b", text: "√(2d/a)", feedback: "Correct. Rearrange d = ½at²." },
      { id: "c", text: "√(d/2a)", feedback: "The factor of two is in the wrong place." },
      { id: "d", text: "2d/a", feedback: "This also has units of time squared." },
    ], correct: "b", explanation: "From d = ½at², t² = 2d/a and t = √(2d/a)."
  },
  {
    id: "q16", topic: "1.3", prompt: "A ball is thrown vertically upward. Upward is positive, and air resistance is negligible. At the highest point:",
    options: [
      { id: "a", text: "vᵧ = 0 and aᵧ = 0", feedback: "Gravity does not switch off when velocity is zero." },
      { id: "b", text: "vᵧ = 0 and aᵧ = −g", feedback: "Correct. Velocity is momentarily zero, but acceleration remains downward." },
      { id: "c", text: "vᵧ > 0 and aᵧ = −g", feedback: "At the highest point, the upward motion has ended." },
      { id: "d", text: "vᵧ = 0 and aᵧ = +g", feedback: "With upward positive, downward acceleration is negative." },
    ], correct: "b", explanation: "At the peak, vᵧ is momentarily zero; gravity still gives aᵧ = −g."
  },
  {
    id: "q17", topic: "1.4", prompt: "A train moves at +18 m/s relative to the ground. A student walks at +2 m/s relative to the train. What is the student’s velocity relative to the ground?",
    options: [
      { id: "a", text: "+16 m/s", feedback: "Subtraction would apply if the student walked opposite the train’s motion." },
      { id: "b", text: "+20 m/s", feedback: "Correct. The two same-direction relative velocities add." },
      { id: "c", text: "+36 m/s", feedback: "Velocities add; they are not multiplied." },
      { id: "d", text: "+2 m/s", feedback: "This is the student’s velocity relative to the train, not the ground." },
    ], correct: "b", explanation: "v(student/ground) = v(student/train) + v(train/ground) = 2 + 18 = +20 m/s."
  },
  {
    id: "q18", topic: "1.4", prompt: "Cars A and B move along +x at 28 m/s and 20 m/s, respectively. What is A’s velocity as measured by B?",
    options: [
      { id: "a", text: "+8 m/s", feedback: "Correct. B sees A moving ahead at the difference in their velocities." },
      { id: "b", text: "−8 m/s", feedback: "This reverses which object is observed from which frame." },
      { id: "c", text: "+48 m/s", feedback: "Same-direction relative velocities subtract." },
      { id: "d", text: "0 m/s", feedback: "Their ground-frame velocities are not equal." },
    ], correct: "a", explanation: "v(A/B) = v(A/G) − v(B/G) = 28 − 20 = +8 m/s."
  },
  {
    id: "q19", topic: "1.4", prompt: "In a ground frame, a particle has xᴾ = x₀ + ut and an observer has xᴼ = wt. Their origins coincide at t = 0. What is the particle’s position measured from the observer?",
    options: [
      { id: "a", text: "x₀ + (u − w)t", feedback: "Correct. Relative position is xᴾ − xᴼ." },
      { id: "b", text: "x₀ + (u + w)t", feedback: "The observer’s position must be subtracted." },
      { id: "c", text: "x₀ + (w − u)t", feedback: "This gives the observer’s position relative to the particle." },
      { id: "d", text: "(u − w)t", feedback: "This incorrectly discards the particle’s initial position." },
    ], correct: "a", explanation: "x(P/O) = xᴾ − xᴼ = x₀ + (u − w)t."
  },
  {
    id: "q20", topic: "1.4", prompt: "A train moves at constant velocity along +x. Ground observers measure a nearby cart’s acceleration as +3.0 m/s². What acceleration do train observers measure?",
    options: [
      { id: "a", text: "+3.0 m/s²", feedback: "Correct. Acceleration is unchanged between inertial frames moving at constant relative velocity." },
      { id: "b", text: "3.0 − U, where U is the train’s speed", feedback: "Speed cannot be subtracted from acceleration; the units differ." },
      { id: "c", text: "−3.0 m/s²", feedback: "Changing frames does not automatically reverse the coordinate direction." },
      { id: "d", text: "0 m/s²", feedback: "Relative velocity changes, but acceleration does not." },
    ], correct: "a", explanation: "Galilean frames moving at constant relative velocity measure the same acceleration."
  },
  {
    id: "q21", topic: "1.5", prompt: "A velocity of 20 m/s points 30° above +x. What are its components?",
    options: [
      { id: "a", text: "vₓ = 10√3 m/s; vᵧ = 10 m/s", feedback: "Correct. The horizontal component is adjacent to the stated angle." },
      { id: "b", text: "vₓ = 10 m/s; vᵧ = 10√3 m/s", feedback: "This interchanges sine and cosine." },
      { id: "c", text: "vₓ = 20 m/s; vᵧ = 20 m/s", feedback: "Components do not each equal the original magnitude." },
      { id: "d", text: "vₓ = 10 m/s; vᵧ = 10 m/s", feedback: "These components would have magnitude 10√2 m/s, not 20 m/s." },
    ], correct: "a", explanation: "vₓ = 20 cos 30° = 10√3 m/s; vᵧ = 20 sin 30° = 10 m/s."
  },
  {
    id: "q22", topic: "1.5", prompt: "A projectile is launched at speed v₀ and angle θ above horizontal. Neglect air resistance. At its highest point, which set is correct?",
    options: [
      { id: "a", text: "vₓ = 0, vᵧ = 0, aᵧ = 0", feedback: "Only the vertical velocity is zero; gravity continues to act." },
      { id: "b", text: "vₓ = v₀ cos θ, vᵧ = 0, aᵧ = −g", feedback: "Correct. Horizontal velocity remains constant while vertical velocity reaches zero." },
      { id: "c", text: "vₓ = v₀, vᵧ = 0, aᵧ = −g", feedback: "The horizontal component is v₀ cos θ, not generally v₀." },
      { id: "d", text: "vₓ = v₀ cos θ, vᵧ = v₀ sin θ, aᵧ = 0", feedback: "This describes the initial velocity components, and gravity never becomes zero." },
    ], correct: "b", explanation: "For ideal projectile motion, aₓ = 0 and aᵧ = −g throughout. At the peak, only vᵧ is zero."
  },
  {
    id: "q23", topic: "1.5", prompt: "A ball is launched horizontally at speed u from height h. Neglect air resistance. Which expression gives its horizontal range?",
    options: [
      { id: "a", text: "u√(2h/g)", feedback: "Correct. Find fall time from vertical motion, then multiply by horizontal speed." },
      { id: "b", text: "u√(h/g)", feedback: "This omits the factor of two in h = ½gt²." },
      { id: "c", text: "2u√(2h/g)", feedback: "This introduces an extra factor of two." },
      { id: "d", text: "h", feedback: "Range depends on launch speed as well as height." },
    ], correct: "a", explanation: "h = ½gt² gives t = √(2h/g); then R = ut = u√(2h/g)."
  },
  {
    id: "q24", topic: "1.5", prompt: "A ball is launched horizontally with the same speed in two trials. Neglect air resistance. The second launch point is four times as high. If the first range is R, the second range is:",
    options: [
      { id: "a", text: "R/2", feedback: "Greater height increases flight time." },
      { id: "b", text: "R", feedback: "Flight time changes with height." },
      { id: "c", text: "2R", feedback: "Correct. R ∝ √h, so multiplying height by four doubles range." },
      { id: "d", text: "4R", feedback: "Range is not directly proportional to height." },
    ], correct: "c", explanation: "Because R = u√(2h/g), R scales with √h. Therefore √(4h) = 2√h."
  },
  {
    id: "q25", topic: "1.5", prompt: "A launcher fires horizontally at the same unknown speed from several heights h. The measured horizontal range is R. Which graph should be linear according to the ideal model?",
    options: [
      { id: "a", text: "R versus h", feedback: "The model predicts R ∝ √h, not R ∝ h." },
      { id: "b", text: "R versus h²", feedback: "Squaring the independent variable does not linearize the square-root relationship." },
      { id: "c", text: "R² versus h", feedback: "Correct. Squaring the model gives a linear relationship." },
      { id: "d", text: "R² versus √h", feedback: "R, rather than R², would be linear in √h." },
    ], correct: "c", explanation: "R² = (2u²/g)h, so a graph of R² versus h is linear with slope 2u²/g."
  }
];
