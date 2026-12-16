// Mock Character Manager Service

export const characterManager = {
  setCurrentChild: (child: any) => {
    console.log('Setting current child:', child);
    localStorage.setItem('currentChild', JSON.stringify(child));
  },

  getCurrentChild: () => {
    const child = localStorage.getItem('currentChild');
    return child ? JSON.parse(child) : null;
  }
};
