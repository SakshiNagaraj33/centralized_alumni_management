import { contributionConfig } from '../config/default.js';
import { HttpError } from '../utils/httpError.js';

export const checkContributionAccess = (requiredUnits = contributionConfig.requiredUnitsForAdvancedFeatures) => {
  return (req, res, next) => {
    if (!req.user) return next(new HttpError('Unauthorized', 401));
    const units = Number(req.user.contributionUnits || 0);
    if (units >= requiredUnits) return next();
    return next(new HttpError('Contribution requirement not met', 403));
  };
};


