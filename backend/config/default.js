export const jwtConfig = {
  secret: process.env.JWT_SECRET || 'dev_jwt_secret',
  expiresIn: '7d',
};

export const contributionConfig = {
  requiredUnitsForAdvancedFeatures: 3,
};


