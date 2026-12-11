/* StudyMaster registry: the data files call these functions to register content.
   Loaded before any data file. No modules / fetch so the site works on file:// */
(function () {
  'use strict';
  const SM = (window.SM = window.SM || {});
  SM.subjects = [];
  SM.subjectMap = {};
  SM.lessonMap = {};
  SM.subMap = {};
  SM.questions = [];
  SM.qMap = {};
  SM.cards = [];
  SM.cardMap = {};
  SM.extraCards = [];
  SM.rawQ = [];
  SM.generators = [];

  // Small stable string hash (FNV-1a 32bit -> base36)
  SM.hash = function (str) {
    let h = 0x811c9dc5;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 0x01000193) >>> 0;
    }
    return h.toString(36);
  };

  SM.addSubject = function (subj) {
    SM.subjects.push(subj);
    SM.subjectMap[subj.id] = subj;
    subj.lessons = subj.lessons || [];
  };

  SM.addLesson = function (subjectId, lesson) {
    const subj = SM.subjectMap[subjectId];
    if (!subj) throw new Error('Unknown subject ' + subjectId);
    lesson.subjectId = subjectId;
    subj.lessons.push(lesson);
    SM.lessonMap[lesson.id] = lesson;
    (lesson.subs || []).forEach(function (s, i) {
      s.lessonId = lesson.id;
      s.subjectId = subjectId;
      s.index = i;
      SM.subMap[s.id] = s;
    });
  };

  /* Questions are authored compactly; the type is inferred from the key used:
     mc (single answer, c[0] is the correct choice), multi, tf, mtf, idq, fill, match, en, ord, pr */
  SM.addQuestions = function (subjectId, lessonId, list) {
    list.forEach(function (q) {
      q.subjectId = subjectId;
      q.lessonId = lessonId;
      SM.rawQ.push(q);
    });
  };

  SM.addCards = function (subjectId, lessonId, list) {
    list.forEach(function (c) {
      c.subjectId = subjectId;
      c.lessonId = lessonId;
      SM.extraCards.push(c);
    });
  };

  // Generators create computed (verified-by-code) questions at load time
  SM.addGenerator = function (fn) { SM.generators.push(fn); };
})();
