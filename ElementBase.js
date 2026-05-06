const elementBase = {
  // Metadata
  name: 'ElementBase',
  version: '1.0.0',
  
  // Position and size
  coordinates: { x: 0, y: 0 },
  dimensions: { width: 0, height: 0 },
 
  // Transformations and visibility
  rotation: 0,
  scale: { x: 1, y: 1 },
  visible: true,
  scaleable: true,
  rotatable: false,
  selected: false,
  
  // Relationships
  parentElement: null,
  childrenElements: [],

  // Motion
  trail:[],
  constraint: {x: 0, y: 0, width: 0, height: 0},


  // Methods
  init: function() {
    console.log('ElementBase initialized');
  },
  
  render: function() {
    console.log('Rendering element');
  }
};

export default elementBase;