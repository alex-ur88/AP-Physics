"use strict";

const UNIT = window.VECTORLAB_CONFIG?.unit || 1;
const TOPIC_IDS = [...document.querySelectorAll("[data-complete-topic]")].map((node) => node.dataset.completeTopic);
const QUESTION_COUNT = window.VECTORLAB_QUESTIONS.length;
const STORAGE_KEY = "vectorlab-unit" + UNIT + "-v1";
const DIAGNOSTIC_IDS = window.VECTORLAB_CONFIG?.diagnosticIds || ["q1", "q5", "q7", "q10", "q13", "q16", "q17", "q20", "q22", "q25"];

const defaultState = {
  completedTopics: [],
  quizAnswers: {},
  bestFullScore: null,
  quizAttempts: 0,
  activeQuiz: null,
  lastUpdated: null,
};

function freshState() {
  return {
    ...defaultState,
    completedTopics: [],
    quizAnswers: {},
    activeQuiz: null,
  };
}

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!saved || typeof saved !== "object") return freshState();
    return {
      ...defaultState,
      ...saved,
      completedTopics: Array.isArray(saved.completedTopics)
        ? [...new Set(saved.completedTopics.filter((topic) => TOPIC_IDS.includes(topic)))]
        : [],
      quizAnswers: saved.quizAnswers && typeof saved.quizAnswers === "object" ? saved.quizAnswers : {},
      bestFullScore: Number.isInteger(saved.bestFullScore) && saved.bestFullScore >= 0 && saved.bestFullScore <= QUESTION_COUNT
        ? saved.bestFullScore
        : null,
      quizAttempts: Number.isInteger(saved.quizAttempts) && saved.quizAttempts >= 0 ? saved.quizAttempts : 0,
      activeQuiz: saved.activeQuiz && typeof saved.activeQuiz === "object" ? saved.activeQuiz : null,
    };
  } catch {
    return freshState();
  }
}

let state = loadState();
let quizSession = null;

function saveState() {
  state.lastUpdated = new Date().toISOString();
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // The lessons and current interaction still work when storage is unavailable.
  }
}

function updateProgressUI() {
  const complete = new Set(state.completedTopics);
  const count = complete.size;
  const countNode = document.querySelector("[data-progress-count]");
  const bar = document.querySelector("[data-progress-bar]");

  if (countNode) countNode.textContent = String(count);
  if (bar) {
    bar.setAttribute("aria-valuenow", String(count));
    const fill = bar.querySelector("span");
    if (fill) fill.style.width = `${(count / TOPIC_IDS.length) * 100}%`;
  }

  document.querySelectorAll("[data-topic-card]").forEach((card) => {
    const isComplete = complete.has(card.dataset.topicCard);
    card.classList.toggle("is-complete", isComplete);
    const label = card.querySelector(".topic-status");
    if (label) label.textContent = isComplete ? "Complete ✓" : "Start";
  });

  document.querySelectorAll("[data-complete-topic]").forEach((button) => {
    const isComplete = complete.has(button.dataset.completeTopic);
    button.classList.toggle("is-complete", isComplete);
    button.textContent = isComplete ? "Completed ✓" : `Mark Topic ${button.dataset.completeTopic} complete`;
    button.setAttribute("aria-pressed", String(isComplete));
  });

  const best = document.querySelector("[data-best-score] strong");
  if (best) {
    best.textContent = Number.isInteger(state.bestFullScore)
      ? `${state.bestFullScore}/${QUESTION_COUNT} · ${Math.round((state.bestFullScore / QUESTION_COUNT) * 100)}%`
      : "Not attempted";
  }
}

function updateSignLab() {
  const lab = document.querySelector("[data-sign-lab]");
  if (!lab) return;
  const velocity = lab.querySelector("[data-sign-velocity]").value;
  const acceleration = lab.querySelector("[data-sign-acceleration]").value;
  const sameDirection = velocity === acceleration;
  const direction = velocity === "positive" ? "right" : "left";
  const result = lab.querySelector("[data-sign-result]");
  const velocityArrow = result.querySelector(".velocity-arrow");
  const accelerationArrow = result.querySelector(".acceleration-arrow");
  velocityArrow.textContent = `velocity ${velocity === "positive" ? "→" : "←"}`;
  accelerationArrow.textContent = `acceleration ${acceleration === "positive" ? "→" : "←"}`;
  result.querySelector("strong").textContent = `${sameDirection ? "Speeding up" : "Slowing down"} while moving ${direction}`;
  result.querySelector("p").textContent = sameDirection
    ? "Velocity and acceleration point in the same direction, so the speed increases."
    : "Velocity and acceleration point in opposite directions, so the speed decreases at this instant.";
}

function describeMotion(v0, vf, acceleration) {
  const direction = (value) => value > 0 ? "right" : "left";
  if (v0 === 0 && acceleration === 0) return "At rest for the entire interval.";
  if (acceleration === 0) return `Moving ${direction(v0)} at constant velocity.`;
  if (v0 === 0) return `Starts from rest and speeds up to the ${direction(vf)}.`;
  if (vf === 0) return `Moving ${direction(v0)} and slowing to rest.`;
  if (v0 * vf < 0) return `Slows while moving ${direction(v0)}, reverses, then speeds up ${direction(vf)}.`;
  return Math.abs(vf) > Math.abs(v0)
    ? `Moving ${direction(v0)} and speeding up.`
    : `Moving ${direction(v0)} and slowing down.`;
}

function updateMotionLab() {
  const lab = document.querySelector("[data-motion-lab]");
  if (!lab) return;
  const v0 = Number(lab.querySelector("[data-v0-input]").value);
  const acceleration = Number(lab.querySelector("[data-a-input]").value);
  const duration = 4;
  const vf = v0 + acceleration * duration;
  const displacement = v0 * duration + 0.5 * acceleration * duration ** 2;
  lab.querySelector("[data-v0-output]").value = String(v0);
  lab.querySelector("[data-a-output]").value = String(acceleration);
  lab.querySelector("[data-final-velocity]").textContent = `${vf} m/s`;
  lab.querySelector("[data-displacement]").textContent = `${displacement} m`;
  lab.querySelector("[data-motion-story]").textContent = describeMotion(v0, vf, acceleration);

  const xFor = (time) => 58 + (time / duration) * 427;
  const yFor = (velocity) => 140 - velocity * (105 / 18);
  const x0 = xFor(0);
  const x1 = xFor(duration);
  const y0 = yFor(v0);
  const y1 = yFor(vf);
  lab.querySelector("[data-motion-line]").setAttribute("d", `M${x0} ${y0} L${x1} ${y1}`);
  lab.querySelector("[data-motion-area]").setAttribute("d", `M${x0} 140 L${x0} ${y0} L${x1} ${y1} L${x1} 140 Z`);

  const points = lab.querySelector("[data-motion-points]");
  points.replaceChildren();
  for (let time = 0; time <= duration; time += 1) {
    const velocity = v0 + acceleration * time;
    const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    circle.setAttribute("cx", String(xFor(time)));
    circle.setAttribute("cy", String(yFor(velocity)));
    circle.setAttribute("r", "5");
    circle.setAttribute("class", "motion-point");
    points.append(circle);
  }
  lab.querySelector("[data-motion-plot-desc]").textContent = `Velocity changes linearly from ${v0} meters per second to ${vf} meters per second over four seconds. The signed area gives a displacement of ${displacement} meters.`;
}

function signedNumber(value) {
  if (value === 0) return "0";
  return `${value > 0 ? "+" : "−"}${Math.abs(value)}`;
}

function directionalVelocity(value) {
  if (value === 0) return "0 m/s (at rest in this frame)";
  return `${signedNumber(value)} m/s ${value > 0 ? "east" : "west"}`;
}

function updateRelativeLab() {
  const lab = document.querySelector("[data-relative-lab]");
  if (!lab) return;
  const train = Number(lab.querySelector("[data-train-input]").value);
  const walker = Number(lab.querySelector("[data-walker-input]").value);
  const ground = train + walker;
  lab.querySelector("[data-train-output]").value = String(train);
  lab.querySelector("[data-walker-output]").value = String(walker);
  lab.querySelector("[data-ground-result]").textContent = directionalVelocity(ground);
  lab.querySelector("[data-train-result]").textContent = directionalVelocity(walker);
  const trainTerm = train >= 0 ? `+ ${train}` : `− ${Math.abs(train)}`;
  lab.querySelector("[data-relative-equation]").textContent = `${signedNumber(walker)} ${trainTerm} = ${signedNumber(ground)} m/s`;
  lab.querySelector("[data-train-car]").style.transform = `translateX(${(train / 20) * 18}%)`;
  lab.querySelector("[data-walker]").style.transform = `translateX(${(train / 20) * 18 + (walker / 5) * 24}%)`;
}

function updateVectorLab() {
  const lab = document.querySelector("[data-vector-lab]");
  if (!lab) return;
  const magnitude = Number(lab.querySelector("[data-magnitude-input]").value);
  const angle = Number(lab.querySelector("[data-angle-input]").value);
  const radians = angle * Math.PI / 180;
  const vx = magnitude * Math.cos(radians);
  const vy = magnitude * Math.sin(radians);
  const clean = (value) => Math.abs(value) < 0.05 ? 0 : value;
  const roundedX = clean(vx).toFixed(1);
  const roundedY = clean(vy).toFixed(1);
  lab.querySelector("[data-magnitude-output]").value = String(magnitude);
  lab.querySelector("[data-angle-output]").value = String(angle);
  lab.querySelector("[data-vx-result]").textContent = `${roundedX} m/s`;
  lab.querySelector("[data-vy-result]").textContent = `${roundedY} m/s`;
  lab.querySelector("[data-component-story]").textContent = Math.abs(vx - vy) < 0.05
    ? "The components are equal."
    : `${vx > vy ? "Horizontal" : "Vertical"} is larger.`;

  const originX = 60;
  const originY = 300;
  const scale = 9;
  const endX = originX + vx * scale;
  const endY = originY - vy * scale;
  lab.querySelector("[data-vector-x]").setAttribute("d", `M${originX} ${originY} L${endX} ${originY}`);
  lab.querySelector("[data-vector-y]").setAttribute("d", `M${originX} ${originY} L${originX} ${endY}`);
  lab.querySelector("[data-vector-resultant]").setAttribute("d", `M${originX} ${originY} L${endX} ${endY}`);
  const arcRadius = 45;
  const arcEndX = originX + arcRadius * Math.cos(radians);
  const arcEndY = originY - arcRadius * Math.sin(radians);
  lab.querySelector("[data-angle-arc]").setAttribute("d", `M${originX + arcRadius} ${originY} A${arcRadius} ${arcRadius} 0 0 0 ${arcEndX} ${arcEndY}`);

  const xLabel = lab.querySelector("[data-x-label]");
  xLabel.setAttribute("x", String(originX + Math.max(vx * scale / 2, 20)));
  xLabel.setAttribute("y", String(originY + 24));
  xLabel.textContent = `vₓ ${roundedX}`;
  const yLabel = lab.querySelector("[data-y-label]");
  yLabel.setAttribute("x", String(originX + 12));
  yLabel.setAttribute("y", String(originY - Math.max(vy * scale / 2, 18)));
  yLabel.textContent = `vᵧ ${roundedY}`;
  const resultantLabel = lab.querySelector("[data-resultant-label]");
  resultantLabel.setAttribute("x", String(endX + 10));
  resultantLabel.setAttribute("y", String(Math.max(endY - 8, 20)));
  resultantLabel.textContent = `${magnitude} m/s`;
  lab.querySelector("[data-vector-desc]").textContent = `A ${magnitude} meter per second vector points ${angle} degrees above horizontal. Its horizontal component is ${roundedX} meters per second and its vertical component is ${roundedY} meters per second.`;
}

function questionById(id) {
  return window.VECTORLAB_QUESTIONS.find((question) => question.id === id);
}

function makeElement(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function updateQuizToolbar() {
  if (!quizSession) return;
  const total = quizSession.ids.length;
  const checked = quizSession.ids.filter((id) => state.quizAnswers[id]?.checked).length;
  document.querySelector("[data-quiz-mode]").textContent = quizSession.label;
  document.querySelector("[data-question-number]").textContent = String(quizSession.index + 1);
  document.querySelector("[data-question-total]").textContent = String(total);
  const progress = document.querySelector("[data-quiz-progress]");
  progress.setAttribute("aria-valuemax", String(total));
  progress.setAttribute("aria-valuenow", String(checked));
  progress.setAttribute("aria-label", `${checked} of ${total} questions checked`);
  progress.querySelector("span").style.width = `${(checked / total) * 100}%`;
}

function renderQuestion({ focusFeedback = false, focusQuestion = false } = {}) {
  if (!quizSession) return;
  const id = quizSession.ids[quizSession.index];
  const question = questionById(id);
  const storedRecord = state.quizAnswers[id];
  const hasValidSelection = question.options.some((option) => option.id === storedRecord?.selected);
  const record = hasValidSelection
    ? {
        selected: storedRecord.selected,
        checked: storedRecord.checked === true,
        correct: storedRecord.checked === true && storedRecord.selected === question.correct,
        attempts: Number.isFinite(storedRecord.attempts) ? storedRecord.attempts : 0,
      }
    : { selected: null, checked: false, correct: false, attempts: 0 };
  if (hasValidSelection) state.quizAnswers[id] = record;
  else if (storedRecord) delete state.quizAnswers[id];
  const container = document.querySelector("[data-quiz-question]");
  const article = makeElement("article", "quiz-question");
  article.tabIndex = -1;
  const topic = makeElement("span", "question-topic", `Topic ${question.topic}`);
  article.append(topic);

  const fieldset = document.createElement("fieldset");
  const legend = makeElement("legend", "", question.prompt);
  legend.id = `quiz-prompt-${question.id}`;
  article.setAttribute("aria-labelledby", legend.id);
  fieldset.append(legend);
  const answerList = makeElement("div", "answer-list");
  question.options.forEach((option, optionIndex) => {
    const label = makeElement("label", "answer-option");
    const input = document.createElement("input");
    input.type = "radio";
    input.name = `answer-${question.id}`;
    input.value = option.id;
    input.dataset.quizChoice = question.id;
    input.checked = record.selected === option.id;
    const choiceLetter = String.fromCharCode(65 + optionIndex);
    const text = makeElement("span", "", `${choiceLetter}. ${option.text}`);
    label.append(input, text);
    answerList.append(label);
  });
  fieldset.append(answerList);
  article.append(fieldset);

  const actions = makeElement("div", "question-actions");
  const check = makeElement("button", "button button-primary", record.checked ? "Check again" : "Check answer");
  check.type = "button";
  check.dataset.checkAnswer = question.id;
  check.disabled = !record.selected;
  actions.append(check);
  article.append(actions);

  let feedback = null;
  if (record.checked && record.selected) {
    const selectedOption = question.options.find((option) => option.id === record.selected);
    feedback = makeElement("div", `question-feedback ${record.correct ? "correct" : "incorrect"}`);
    feedback.setAttribute("role", "status");
    feedback.setAttribute("aria-live", "polite");
    feedback.tabIndex = -1;
    feedback.append(makeElement("h4", "", record.correct ? "Correct ✓" : "Not yet — revise your model"));
    feedback.append(makeElement("p", "", selectedOption.feedback));
    feedback.append(makeElement("p", "feedback-explanation", `Check: ${question.explanation}`));
    article.append(feedback);
  }

  container.replaceChildren(article);
  const previous = document.querySelector("[data-previous-question]");
  const next = document.querySelector("[data-next-question]");
  previous.disabled = quizSession.index === 0;
  next.disabled = !record.checked;
  next.textContent = quizSession.index === quizSession.ids.length - 1 ? "View results →" : "Next →";
  updateQuizToolbar();
  state.activeQuiz = { mode: quizSession.mode, ids: quizSession.ids, index: quizSession.index, label: quizSession.label };
  saveState();
  if (focusFeedback && feedback) feedback.focus();
  else if (focusQuestion) article.focus();
}

function startQuiz(mode, customIds = null) {
  const allIds = window.VECTORLAB_QUESTIONS.map((question) => question.id);
  const ids = customIds || (mode === "diagnostic" ? DIAGNOSTIC_IDS : allIds);
  const label = mode === "diagnostic" ? "Diagnostic" : mode === "retry" ? "Retry missed" : `Full Unit ${UNIT} practice`;
  const saved = state.activeQuiz;
  const canResume = !customIds && saved?.mode === mode && JSON.stringify(saved.ids) === JSON.stringify(ids);

  if (!canResume) {
    ids.forEach((id) => { delete state.quizAnswers[id]; });
  }
  quizSession = {
    mode,
    ids: [...ids],
    label,
    index: canResume ? Math.max(0, Math.min(Math.trunc(Number(saved.index)) || 0, ids.length - 1)) : 0,
    completed: false,
  };
  document.querySelector("[data-practice-launcher]").hidden = true;
  document.querySelector("[data-quiz-summary]").hidden = true;
  document.querySelector("[data-quiz-shell]").hidden = false;
  renderQuestion({ focusQuestion: true });
  document.querySelector("[data-quiz-shell]").scrollIntoView({ behavior: preferredScrollBehavior(), block: "start" });
}

function preferredScrollBehavior() {
  return window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ? "auto" : "smooth";
}

function showPracticeLauncher() {
  const launcher = document.querySelector("[data-practice-launcher]");
  launcher.hidden = false;
  const firstChoice = launcher.querySelector("[data-start-quiz]");
  firstChoice?.focus({ preventScroll: true });
  launcher.scrollIntoView({ behavior: preferredScrollBehavior(), block: "center" });
}

function exitQuiz() {
  document.querySelector("[data-quiz-shell]").hidden = true;
  document.querySelector("[data-quiz-summary]").hidden = true;
  showPracticeLauncher();
  quizSession = null;
}

function showQuizSummary() {
  if (!quizSession || quizSession.completed) return;
  quizSession.completed = true;
  const questions = quizSession.ids.map(questionById);
  const score = questions.filter((question) => state.quizAnswers[question.id]?.correct).length;
  const total = questions.length;
  const missed = questions.filter((question) => !state.quizAnswers[question.id]?.correct).map((question) => question.id);
  if (quizSession.mode === "full") {
    state.quizAttempts += 1;
    state.bestFullScore = Math.max(state.bestFullScore ?? 0, score);
  }
  state.activeQuiz = null;
  saveState();
  updateProgressUI();

  document.querySelector("[data-quiz-shell]").hidden = true;
  const summary = document.querySelector("[data-quiz-summary]");
  summary.hidden = false;
  document.querySelector("[data-summary-score]").textContent = String(score);
  document.querySelector("[data-summary-total]").textContent = String(total);
  document.querySelector("[data-summary-message]").textContent = score === total
    ? "Every model held up. Explain two answers aloud to make the learning durable."
    : `You have ${missed.length} question${missed.length === 1 ? "" : "s"} to revisit. Use the topic breakdown to choose your next lesson.`;

  const breakdown = document.querySelector("[data-topic-breakdown]");
  breakdown.replaceChildren();
  [...new Set(questions.map((question) => question.topic))].forEach((topic) => {
    const topicQuestions = questions.filter((question) => question.topic === topic);
    const topicScore = topicQuestions.filter((question) => state.quizAnswers[question.id]?.correct).length;
    const card = makeElement("div", "topic-score");
    card.append(makeElement("span", "", `Topic ${topic}`), makeElement("strong", "", `${topicScore}/${topicQuestions.length}`));
    breakdown.append(card);
  });
  const retry = document.querySelector("[data-retry-missed]");
  retry.hidden = missed.length === 0;
  retry.dataset.missedIds = missed.join(",");
  summary.focus();
}

document.addEventListener("click", (event) => {
  const completeButton = event.target.closest("[data-complete-topic]");
  if (completeButton) {
    const topic = completeButton.dataset.completeTopic;
    const topics = new Set(state.completedTopics);
    topics.has(topic) ? topics.delete(topic) : topics.add(topic);
    state.completedTopics = [...topics];
    saveState();
    updateProgressUI();
    return;
  }

  if (event.target.closest("[data-reset-progress]")) {
    document.querySelector("[data-reset-dialog]")?.showModal();
    return;
  }
  if (event.target.closest("[data-cancel-reset]")) {
    document.querySelector("[data-reset-dialog]")?.close();
    return;
  }
  if (event.target.closest("[data-confirm-reset]")) {
    try { localStorage.removeItem(STORAGE_KEY); } catch { /* no stored data to remove */ }
    state = freshState();
    quizSession = null;
    document.querySelector("[data-reset-dialog]")?.close();
    document.querySelector("[data-quiz-shell]").hidden = true;
    document.querySelector("[data-quiz-summary]").hidden = true;
    document.querySelector("[data-practice-launcher]").hidden = false;
    updateProgressUI();
    return;
  }

  const start = event.target.closest("[data-start-quiz]");
  if (start) {
    startQuiz(start.dataset.startQuiz);
    return;
  }
  if (event.target.closest("[data-exit-quiz]")) {
    exitQuiz();
    return;
  }
  if (event.target.closest("[data-previous-question]") && quizSession) {
    quizSession.index = Math.max(0, quizSession.index - 1);
    renderQuestion({ focusQuestion: true });
    return;
  }
  if (event.target.closest("[data-next-question]") && quizSession) {
    const record = state.quizAnswers[quizSession.ids[quizSession.index]];
    if (!record?.checked) return;
    if (quizSession.index === quizSession.ids.length - 1) showQuizSummary();
    else {
      quizSession.index += 1;
      renderQuestion({ focusQuestion: true });
    }
    return;
  }
  const check = event.target.closest("[data-check-answer]");
  if (check && quizSession) {
    const id = check.dataset.checkAnswer;
    const question = questionById(id);
    const record = state.quizAnswers[id];
    if (!record?.selected) return;
    record.checked = true;
    record.correct = record.selected === question.correct;
    record.attempts = (record.attempts || 0) + 1;
    saveState();
    renderQuestion({ focusFeedback: true });
    return;
  }
  const retry = event.target.closest("[data-retry-missed]");
  if (retry) {
    const ids = retry.dataset.missedIds.split(",").filter(Boolean);
    if (ids.length) startQuiz("retry", ids);
    return;
  }
  if (event.target.closest("[data-new-practice]")) {
    document.querySelector("[data-quiz-summary]").hidden = true;
    showPracticeLauncher();
  }
});

document.addEventListener("change", (event) => {
  if (event.target.matches("[data-sign-velocity], [data-sign-acceleration]")) updateSignLab();
  if (event.target.matches("[data-v0-input], [data-a-input]")) updateMotionLab();
  if (event.target.matches("[data-train-input], [data-walker-input]")) updateRelativeLab();
  if (event.target.matches("[data-magnitude-input], [data-angle-input]")) updateVectorLab();
  if (event.target.matches("[data-quiz-choice]") && quizSession) {
    const id = event.target.dataset.quizChoice;
    const previous = state.quizAnswers[id] || { attempts: 0 };
    state.quizAnswers[id] = {
      ...previous,
      selected: event.target.value,
      checked: false,
      correct: false,
    };
    saveState();
    const checkButton = document.querySelector("[data-check-answer]");
    if (checkButton) {
      checkButton.disabled = false;
      checkButton.textContent = "Check answer";
    }
    document.querySelector(".question-feedback")?.remove();
    const nextButton = document.querySelector("[data-next-question]");
    if (nextButton) nextButton.disabled = true;
  }
});

const lessonLinks = [...document.querySelectorAll(".lesson-nav a[href^='#']")];
const observedSections = lessonLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

if ("IntersectionObserver" in window && observedSections.length) {
  const observer = new IntersectionObserver((entries) => {
    const visible = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (!visible) return;
    lessonLinks.forEach((link) => {
      const active = link.getAttribute("href") === `#${visible.target.id}`;
      link.classList.toggle("active", active);
      if (active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }, { rootMargin: "-25% 0px -60%", threshold: [0.05, 0.2, 0.5] });
  observedSections.forEach((section) => observer.observe(section));
}

updateProgressUI();
updateSignLab();
updateMotionLab();
updateRelativeLab();
updateVectorLab();
