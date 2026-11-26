const path = require('node:path');

const busArbids  = require(path.join(__dirname, 'bus-arbids.js'));
const busModules = require(path.join(__dirname, 'bus-modules.js'));

const busData = require(path.join(__dirname, '../lib/bus-data.js'));

const bus_object = {
	arbids  : busArbids,  // CANBUS ARBIDs
	cmds    : null,       // IBUS/KBUS shared commands
	data    : busData,    // Data sender/router (based on dst)
	modules : busModules, // DBUS/IBUS/KBUS module IDs
};


switch (app_intf) {
	case 'client' : {
		bus_object.cmds = require(path.join(__dirname, '../lib/bus-cmds.js')); // IBUS/KBUS shared commands
	}
}


module.exports = bus_object;
