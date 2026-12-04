const POINTS_KEY = 'saberplus_user_points';

export const storageService = {
  getPoints() {
    return parseInt(localStorage.getItem(POINTS_KEY)) || 0;
  },
  savePoints(points) {
    localStorage.setItem(POINTS_KEY, points);
  }
};