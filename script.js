(function () {
  "use strict";

  var form = document.getElementById("workflow-form");
  var results = document.getElementById("results");
  var resultsContent = document.getElementById("results-content");
  var taskError = document.getElementById("task-error");
  var resetButton = document.getElementById("reset-button");
  var printButton = document.getElementById("print-button");

  var roleExamples = {
    "Operations": "reporting, spreadsheet consolidation, daily updates and exception checks",
    "HR": "policy summaries, onboarding checklists and employee communications",
    "Sales": "lead summaries, follow-up emails and CRM notes",
    "Marketing": "campaign briefs, content repurposing and performance summaries",
    "Finance": "variance summaries, invoice checks and reporting notes, with careful handling of sensitive data",
    "Customer Support": "ticket summarisation, draft responses and escalation notes",
    "Learning and Development": "learner resources, feedback summaries and training plans",
    "Project Management": "status reports, risk logs and action tracking",
    "Other": "summaries, draft communications, checklists and repeatable review steps"
  };

  var maturityStages = [
    ["Manual process", "The task is completed by hand each time, with knowledge held in notes, habits or individual experience."],
    ["AI-assisted task", "AI helps with one part of the work, such as summarising, drafting, checking or reformatting information."],
    ["Reusable prompt/template", "The team uses a consistent prompt, input structure and output format so results are easier to review and improve."],
    ["Semi-automated workflow", "Steps are connected with approved tools, templates or workflow software, while a person reviews important outputs."],
    ["Automated workflow with human review", "Routine steps run with minimal manual effort, but people approve decisions, sensitive outputs and exceptions."]
  ];

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var data = getFormData();

    if (!data.task.trim()) {
      taskError.textContent = "Please enter the task you want to improve before generating a plan.";
      document.getElementById("task").focus();
      results.classList.add("hidden");
      return;
    }

    taskError.textContent = "";
    renderResults(data);
    results.classList.remove("hidden");
    results.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  resetButton.addEventListener("click", function () {
    form.reset();
    taskError.textContent = "";
    results.classList.add("hidden");
    resultsContent.textContent = "";
    document.getElementById("task").focus();
  });

  printButton.addEventListener("click", function () {
    window.print();
  });

  resultsContent.addEventListener("click", function (event) {
    if (!event.target.classList.contains("copy-prompt")) {
      return;
    }

    var button = event.target;
    var promptText = button.getAttribute("data-prompt") || "";
    copyText(promptText, button);
  });

  function getFormData() {
    return {
      task: valueOf("task"),
      frequency: valueOf("frequency"),
      tools: valueOf("tools"),
      inputData: valueOf("inputData"),
      output: valueOf("output"),
      painPoint: valueOf("painPoint"),
      dataRisk: valueOf("dataRisk"),
      approval: valueOf("approval"),
      role: valueOf("role")
    };
  }

  function valueOf(id) {
    return document.getElementById(id).value.trim();
  }

  function renderResults(data) {
    resultsContent.textContent = "";

    appendSection("Suitability score", buildSuitability(data), true);
    appendSection("Current workflow summary", [
      "Task: " + data.task,
      "Frequency: " + data.frequency,
      "Tools involved: " + fallback(data.tools, "not specified"),
      "Inputs: " + fallback(data.inputData, "not specified"),
      "Needed output: " + fallback(data.output, "not specified"),
      "Main pain point: " + fallback(data.painPoint, "not specified")
    ]);
    appendSection("AI opportunity summary", buildOpportunity(data));
    appendSection("Suggested AI-supported workflow", buildWorkflow(data), false, "ol");
    appendPrompts(data);
    appendSection("Human review points", buildHumanReview(data));
    appendPrivacySection(data);
    appendMaturityPathway();
    appendSection("Recommended next 3 steps", buildNextSteps(data), false, "ol");
  }

  function buildSuitability(data) {
    var hasClearOutput = data.output.trim().length > 2;
    var vagueTask = data.task.trim().length < 12;
    var highRisk = data.dataRisk === "Personal/customer/confidential data";
    var repeatedOften = data.frequency === "Daily" || data.frequency === "Weekly";
    var score = "Low";
    var explanation = "This looks like a lower suitability task because it may need clearer inputs, clearer outputs or careful judgement before AI is useful.";

    if (repeatedOften && hasClearOutput && !highRisk && !vagueTask) {
      score = "High";
      explanation = "This is a strong candidate because it repeats often, has a defined output and does not appear to involve high-risk data.";
    } else if ((repeatedOften && highRisk && hasClearOutput) || (!repeatedOften && hasClearOutput && !vagueTask)) {
      score = "Medium";
      explanation = highRisk
        ? "This may be useful for AI workflow improvement, but the data risk means you should use approved tools, anonymised examples and human review."
        : "This may be useful for AI workflow improvement, especially if you start with reusable prompts and templates before automation.";
    }

    return ["Score: " + score, explanation];
  }

  function buildOpportunity(data) {
    var points = [];
    if (data.frequency === "Daily" || data.frequency === "Weekly") {
      points.push("Because this task happens " + data.frequency.toLowerCase() + ", it may be a stronger candidate for workflow improvement and time savings.");
    } else {
      points.push("Because this task happens " + data.frequency.toLowerCase() + ", start with reusable prompts and templates before considering automation.");
    }

    points.push("AI is best used here to support repeatable steps such as summarising, drafting, checking, structuring and turning inputs into a consistent " + fallback(data.output, "output") + ".");
    points.push("For " + data.role + ", relevant examples include " + roleExamples[data.role] + ".");

    var toolAdvice = buildToolAdvice(data.tools);
    return points.concat(toolAdvice);
  }

  function buildToolAdvice(tools) {
    var text = tools.toLowerCase();
    var advice = [];

    if (containsAny(text, ["excel", "spreadsheet", "google sheets", "sheets"])) {
      advice.push("For spreadsheet work, consider standardised templates, Power Query, formulas, and possible automation through Power Automate, Zapier, Make or n8n.");
    }
    if (containsAny(text, ["outlook", "email", "gmail"])) {
      advice.push("For email work, use AI-assisted drafting and summarisation, with human approval before anything is sent.");
    }
    if (containsAny(text, ["teams", "meetings", "meeting", "notes"])) {
      advice.push("For meetings and notes, use AI to summarise discussion points, extract actions and prepare follow-up messages.");
    }
    if (!advice.length) {
      advice.push("Look for the most repeatable part of the task first, then create a standard input format and review checklist.");
    }

    return advice;
  }

  function buildWorkflow(data) {
    return [
      "Collect the input information in a consistent format: " + fallback(data.inputData, "source notes, files or messages") + ".",
      "Remove unnecessary details, sensitive information and anything the AI does not need to complete the task.",
      "Use a reusable prompt to ask AI to create the first version of the " + fallback(data.output, "required output") + ".",
      "Ask AI to highlight assumptions, risks, missing information and unclear points.",
      "Review the result against the original information, workplace policy and the intended audience.",
      "Create the final version, record any changes, and improve the prompt or template for next time."
    ];
  }

  function buildHumanReview(data) {
    var points = [
      "Check facts, figures, names, dates and any recommendation before using the output.",
      "Confirm the tone, level of detail and audience fit.",
      "Review assumptions, missing information and anything the AI says is uncertain."
    ];

    if (data.approval === "Yes" || data.approval === "Not sure") {
      points.push("Add a clear human-in-the-loop step before sending, publishing or making decisions.");
    } else {
      points.push("Even without formal approval, sample test outputs and schedule periodic review so errors do not become routine.");
    }

    return points;
  }

  function appendPrivacySection(data) {
    var points = [];
    var isWarning = data.dataRisk === "Personal/customer/confidential data";

    if (isWarning) {
      points.push("Do not paste personal, customer or confidential data into public AI tools.");
      points.push("Use anonymised or fictional examples where possible, and use approved enterprise tools for real workplace data.");
      points.push("Check organisational AI and data policies before using AI in this workflow.");
      points.push("Keep human review in place for decisions, sensitive communications and exceptions.");
    } else if (data.dataRisk === "Some internal business data") {
      points.push("Remove unnecessary internal details before using AI.");
      points.push("Check workplace AI and data policies, especially if the output may be shared outside your team.");
      points.push("Review AI outputs before relying on them.");
    } else {
      points.push("This appears lower risk, but you should still avoid sharing unnecessary data and review AI outputs carefully.");
      points.push("Use only the information needed for the task.");
      points.push("Keep a person responsible for the final output.");
    }

    appendSection("Data/privacy checklist", points, false, "ul", isWarning);
  }

  function buildNextSteps(data) {
    return [
      "Write a one-page version of the current process, including inputs, tools, decisions and final output.",
      "Create one reusable prompt and test it on a safe sample of the task.",
      "Review the result with a colleague or manager, then decide whether to standardise the template or explore light automation."
    ];
  }

  function appendPrompts(data) {
    var output = fallback(data.output, "workplace output");
    var task = data.task;
    var prompts = [
      "Summarise the key points from the following information and highlight anything unusual, missing or unclear.",
      "Turn this information into a concise " + output + " for a professional audience.",
      "Identify any assumptions, risks or missing information that a human should check before this is used.",
      "Draft a clear update message about " + task + " using a professional tone, including key points, risks and next steps.",
      "Create a checklist for completing this workflow consistently each time.",
      "Review this draft " + output + " and suggest improvements for clarity, accuracy and safe use."
    ];

    var section = createSection("Recommended prompt examples");
    var list = document.createElement("div");
    list.className = "prompt-list";

    prompts.forEach(function (prompt) {
      var card = document.createElement("div");
      card.className = "prompt-card";

      var text = document.createElement("p");
      text.textContent = prompt;

      var button = document.createElement("button");
      button.type = "button";
      button.className = "button secondary copy-prompt";
      button.textContent = "Copy prompt";
      button.setAttribute("data-prompt", prompt);

      var status = document.createElement("span");
      status.className = "copy-status";
      status.setAttribute("aria-live", "polite");

      card.appendChild(text);
      card.appendChild(button);
      card.appendChild(status);
      list.appendChild(card);
    });

    section.appendChild(list);
    resultsContent.appendChild(section);
  }

  function appendMaturityPathway() {
    var section = createSection("Automation maturity pathway");

    maturityStages.forEach(function (stage, index) {
      var row = document.createElement("div");
      row.className = "maturity-stage";

      var number = document.createElement("span");
      number.className = "stage-number";
      number.textContent = String(index + 1);

      var copy = document.createElement("div");
      var title = document.createElement("h3");
      var description = document.createElement("p");
      title.textContent = stage[0];
      description.textContent = stage[1];

      copy.appendChild(title);
      copy.appendChild(description);
      row.appendChild(number);
      row.appendChild(copy);
      section.appendChild(row);
    });

    resultsContent.appendChild(section);
  }

  function appendSection(title, items, isScore, listType, isWarning) {
    var section = createSection(title);

    if (isWarning) {
      var warning = document.createElement("p");
      warning.className = "warning";
      warning.textContent = "High data risk: use extra care before involving any AI tool.";
      section.appendChild(warning);
    }

    if (isScore) {
      var score = document.createElement("p");
      score.className = "score";
      score.textContent = items[0];
      var explanation = document.createElement("p");
      explanation.textContent = items[1];
      section.appendChild(score);
      section.appendChild(explanation);
    } else {
      var list = document.createElement(listType === "ol" ? "ol" : "ul");
      items.forEach(function (item) {
        var li = document.createElement("li");
        li.textContent = item;
        list.appendChild(li);
      });
      section.appendChild(list);
    }

    resultsContent.appendChild(section);
  }

  function createSection(title) {
    var section = document.createElement("section");
    section.className = "result-section";
    var heading = document.createElement("h3");
    heading.textContent = title;
    section.appendChild(heading);
    return section;
  }

  function containsAny(text, terms) {
    return terms.some(function (term) {
      return text.indexOf(term) !== -1;
    });
  }

  function fallback(value, fallbackText) {
    return value && value.trim() ? value.trim() : fallbackText;
  }

  function copyText(text, button) {
    var status = button.nextElementSibling;

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        showCopied(status);
      }).catch(function () {
        fallbackCopy(text, status);
      });
    } else {
      fallbackCopy(text, status);
    }
  }

  function fallbackCopy(text, status) {
    var textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.left = "-9999px";
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand("copy");
      showCopied(status);
    } catch (error) {
      status.textContent = "Select and copy manually";
    }
    document.body.removeChild(textarea);
  }

  function showCopied(status) {
    status.textContent = "Copied";
    window.setTimeout(function () {
      status.textContent = "";
    }, 1800);
  }
})();
