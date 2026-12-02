// Copy range B12:K22 from the Sheets here
let split = `lmaa02+04.4f AMä	29	läi11.5ABI TLy	27	lyh02.4f ATa	28	lyh05.3ABI VKo	21	läi10.4ABI JJu	28
lmaa02+04.2f HNo	24	lsaa05 JSn	12	lyh02.2f VKo	32	lte01.5ef OVi	23	lte01.2f ALa	34
lmab10.1ABI EMa	27	ls215.o2 MAl	14	lrub05.1 MPa	30	lps01.3f MiV	30	lrub05.5 TNu	28
lmaa14.1ABI EHä	28	lrub09.4ABI MPa	14	lps07.1ABI LLa	17	lps01.1f LLa	31	lrua09.2ABI PAu	12
lmaa06.4f NNu	29	lps04.2fe LLa	26	lps01.4f MiV	30	lhi02.6ef SHi	28	lmaa14.3ABI AMä	29
läi11.4ABI JJu	26	lfy06.1fe JMa	26	lmab02.1f EMa	24	lhi02.3f ATa	31	lmaa12.2f HNo	22
läi10.2ABI HTe	22	lfy01+02.6ef MSl	26	lmaa02+04.1f NNu	28	lena06.2 PAu	24	lfy01+02.2f EHy	26
lke07.3ABI HHu	25	leaa05 RWe	9	lhi12.ABI SHi	22	lena06.1 RWe	24	lena06.7 RWe	16
lbi02+03.5ef POj	33	lbi05.1fe ARa	25	lfy10.2ABI JMa	19	lena03.6 PSk	32	lena06.4 RKo	17
		lbi01.7ef CFr	27	lena06.3 PSk	20			lbi01.3f ARa	26
		lop02.5 PKa	26						`;

// Copy range B27:K38 from the Sheets  here
let normal = `lyh05.3ABI VKo	21	lli01.3fe PBo	28	lmaa12.3f EHä	29	lmaa02+04.4f AMä	29	lli01.7ef JWi	27
lte01.5ef OVi	23	lli01.1fe ALa	26	lmaa02+04.6ef PRu	22	lmaa02+04.2f HNo	24	lku01.6ef KEs	28
lps01.3f MiV	30	lke04.2fe HHu	28	lmaa02+04.5f AMä	27	lmab10.1ABI EMa	27	lku01.5f EPe	26
lps01.1f LLa	31	lke01+02.5fe EMa	26	lmaa02+04.3f HNo	27	lmaa14.1ABI EHä	28	lke01+02.1f HHu	26
lhi02.6ef SHi	28	lku01.2f EPe	25	läi11.3ABI JJu	28	lmaa06.4f NNu	29	lyh02.6ef ATa	33
lhi02.3f ATa	31	lmu01.4e TTu	24	läi11.1ABI HTe	21	läi11.4ABI JJu	26	lsaa09.ABI/lsab209.ABI/lsab310.ABI JSn	20
lfy10.3ABI JMa	20	lmaa14.4ABI AMä	20	läi10.3ABI TLy	27	läi10.2ABI HTe	22	lrub09.3ABI MPa	19
lena06.2 PAu	24	lmaa12.1f HNo	29	läi02+06.2 MHe	26	lke07.3ABI HHu	25	lhi02.1f SHi	28
lena06.1 RWe	24	lop02.9 KMa	10	lena06.6 PAu	21	lbi02+03.5ef POj	33	lfy01+02.4f JMa	25
lena03.6 PSk	32	lop02.2 SRa	17	lena07.5 RKo	34	lfy10.3ABI JMa	20	lfi02.3f LLa	32
				lbi07.3ABI POj	2				
									`;

/**
 * Transposes the given array, swapping columns and rows.
 * @template T
 * @param {T[][]} array
 * @param {T} def - Default value to fill cells with if the rows are not even
 * @returns {T[][]}
 */
function transpose(array, def) {
  // Source - https://stackoverflow.com/a/17428705
  // Posted by Fawad Ghafoor, modified by community. See post 'Timeline' for change history
  // Retrieved 2026-08-19, License - CC BY-SA 4.0

  return array[0].map((_, colIndex) =>
    array.map((row) => (colIndex < row.length ? row[colIndex] : def)),
  );
}

/**
 * Zips the given arrays.
 * @template T
 * @param {T[]} array1
 * @param {T[]} array2
 * @returns {[T, T][]}
 */
function zip(array1, array2) {
  if (array1.length != array2.length)
    throw new Error(`Lengths inequal: ${array1.length} != ${array2.length}`);

  return array1.map((val, i) => [val, array2[i]]);
}

/**
 * Extracts the courses on the days of the week from a TSV (tab-separated values) string.
 * @param {string} text
 * @returns {string[][]} Array of days of week containing arrays of courses.
 */
function parseTSV(text) {
  const rows = text.split("\n").map((row) => row.split("\t"));
  const columns = transpose(rows, "");

  // remove odd indices
  const daysOfWeek = columns.filter((_, index) => index % 2 === 0);

  return daysOfWeek;
}

const splitDays = parseTSV(split);
const normalDays = parseTSV(normal);
/** @type {[splitCourses: string[], normalCourses: string[]][]} */
const dayStacks = zip(splitDays, normalDays);

console.log(
  "Old string format:",
  dayStacks
    .map((lunchtimes) =>
      lunchtimes.map((courses) => courses.join(",")).join("*"),
    )
    .join("?"),
);

// Note: Sunday is the first day of week due to Date.getDay()
const dayNamesEnglish = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];
const dayNamesFinnish = [
  "Sunnuntai",
  "Maanantai",
  "Tiistai",
  "Keskiviikko",
  "Torstai",
  "Perjantai",
  "Lauantai",
];

/** @type {string[]} */
let splits = [];
/** @type {string[]} */
let normals = [];
/** @type {string[]} */
let allCourses = [];

let chosenDayIdx = 0;
let onkoVklp = () => {
  let chosenDayName = dayNamesEnglish[chosenDayIdx];
  return chosenDayName == "Saturday" || chosenDayName == "Sunday";
};

const courseSelect = document.getElementById("dd");
const resultLbl = document.getElementById("resultLbl");
const dayLbl = document.getElementById("dayLbl");

function previousDay() {
  // +7 is required because JavaScript's remainder operator doesn't wrap -1 to 6 (unlike a modulo operator).
  chosenDayIdx = (chosenDayIdx - 1 + 7) % 7;
  loadDay();
}

function nextDay() {
  chosenDayIdx = (chosenDayIdx + 1) % 7;
  loadDay();
}

function loadDay() {
  loadDayVariables();

  courseSelect.textContent = "";
  allCourses.forEach(addCourseToSelect);

  dayLbl.textContent = dayNamesFinnish[chosenDayIdx];
  loadCourseFromStorage();
  showResult();
}

window.addEventListener("load", () => {
  chosenDayIdx = new Date().getDay();
  loadDay();
});

function loadDayVariables() {
  const mondayFirstIndex = (chosenDayIdx + 6) % 7;

  let dayStack = dayStacks[mondayFirstIndex];
  splits = dayStack?.[0] ?? [];
  normals = dayStack?.[1] ?? [];

  allCourses = [...splits, ...normals];
}

function showResult() {
  if (onkoVklp()) {
    resultLbl.textContent = "VKLP!";
  } else if (courseSelect.value && splits.includes(courseSelect.value)) {
    resultLbl.textContent = "SPLIT";
  } else if (courseSelect.value && normals.includes(courseSelect.value)) {
    resultLbl.textContent = "NORMAALI";
  } else {
    resultLbl.textContent = "?";
  }
}

function showUnknownResult() {
  if (onkoVklp()) {
    resultLbl.textContent = "VKLP!";
  } else {
    resultLbl.textContent = "?";
  }
}

function addCourseToSelect(item) {
  if (item.length === 0) {
    return;
  }

  let opt = document.createElement("option");
  opt.value = item;
  opt.textContent = item;
  courseSelect.appendChild(opt);
}

function saveCourseToStorage() {
  if (!onkoVklp())
    localStorage.setItem(dayNamesEnglish[chosenDayIdx], courseSelect.value);
}

function loadCourseFromStorage() {
  if (!onkoVklp())
    courseSelect.value = localStorage.getItem(dayNamesEnglish[chosenDayIdx]);
}

function courseSelectHandler() {
  showUnknownResult();
}

function showHandler() {
  showResult();
  saveCourseToStorage();
}
