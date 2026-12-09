import { extend } from 'vee-validate';

extend("weightRule", {
  validate(v) {
      if (v === null || v === undefined || (typeof v === "string" && !v.trim()))
            return true;
      const num = Number(v);
      if (isNaN(num))
          return "Please enter a valid number for weight in kilograms (kg).";
      if (num >= 1 && num <= 200.0)
            return true;
      if (num > 200.0)
          return "It seems unlikely that the subject's weight exceeds 200 kg. Please ensure that you are using the correct units. The weight should be specified in kilograms (kg).";
      return "It seems unlikely that the subject's weight is less than 1 kg. Please ensure that you are using the correct units. The weight should be specified in kilograms (kg).";
  }
})

extend ("heightRule", {
    validate(v) {
        if (v === null || v === undefined || (typeof v === "string" && !v.trim()))
            return true;
        const num = Number(v);
        if (isNaN(num))
            return "Please enter a valid number for height in meters (m).";
        if (num >= 0.1 && num <= 3.0)
            return true;
        if (num > 3.0)
            return "It seems unlikely that the subject's height exceeds 3 m. Please ensure that you are using the correct units. The height should be specified in meters (m).";
        return "It seems unlikely that the subject's height is less than 0.1 m. Please ensure that you are using the correct units. The height should be specified in meters (m).";
    }
})

extend("birthYearRule", {
    validate(v) {
        const currentYear = new Date().getFullYear();
        if (!v)
            return true;
        const num = Number(v);
        if (isNaN(num) || !Number.isInteger(num))
            return "Please enter a valid 4-digit birth year (yyyy).";
        if (num >= 1900 && num <= currentYear)
            return true;
        if (num > currentYear)
            return `The subject's birth year cannot be set in the future. Please ensure that you are using the correct units. The birth year should be earlier than the current year ${currentYear} and specified in years (yyyy) format.`;
        return "It seems unlikely that the subject's birth year predates 1900. Please ensure that you are using the correct units. The birth year should be specified in years (yyyy) format.";
    }
})

extend("subjectTagsRule", {
    validate(v) {
        if (!v) return true;
        if (Array.isArray(v) && v.length > 0)
            return true;
        if (!Array.isArray(v))
            return "The subject tags must be contained in an array.";
        if (Array.isArray(v) && v.length == 0)
            return "You must add at least one subject tag. For subjects with no conditions, select 'Unimpaired'.";
    }
})

export const rules = {
    weightRule: { weightRule: true },
    heightRule: { heightRule: true },
    birthYearRule: { birthYearRule: true },
    subjectTagsRule: { subjectTagsRule: true }
}
