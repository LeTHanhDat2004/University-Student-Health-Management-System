const { User, Appointment, HealthDeclaration } = require('../models');
const { Op } = require('sequelize');

exports.getOverview = async (req, res) => {
  try {
    
    const studentCount = await User.count({ where: { role: 'student' } });
    const staffCount = await User.count({ where: { role: 'staff' } });
    const familyCount = await User.count({ where: { role: 'family' } });

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const appointmentsToday = await Appointment.count({
      where: {
        appointment_time: {
          [Op.gte]: today,
          [Op.lt]: tomorrow,
        },
      },
    });

    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const declarations = await HealthDeclaration.findAll({
      where: {
        declaration_date: {
          [Op.gte]: thirtyDaysAgo,
        },
      },
    });

    let avgBMI = null;
    let avgTemp = null;
    let symptomCount = 0;
    let totalCount = declarations.length;
    let mentalStates = {};

    if (totalCount > 0) {

      const totalBMI = declarations.reduce((sum, d) => sum + (d.bmi || 0), 0);
      const totalTemp = declarations.reduce((sum, d) => sum + (d.temperature || 0), 0);
      const bmiCount = declarations.filter((d) => d.bmi !== null).length;
      const tempCount = declarations.filter((d) => d.temperature !== null).length;

      avgBMI = bmiCount > 0 ? (totalBMI / bmiCount).toFixed(2) : null;
      avgTemp = tempCount > 0 ? (totalTemp / tempCount).toFixed(2) : null;

      symptomCount = declarations.filter((d) => d.symptoms && d.symptoms.trim() !== '').length;


      declarations.forEach((d) => {
        if (d.mental_state) {
          mentalStates[d.mental_state] = (mentalStates[d.mental_state] || 0) + 1;
        }
      });
    }

 
    res.json({
      userCounts: {
        students: studentCount,
        staff: staffCount,
        families: familyCount,
        total: studentCount + staffCount + familyCount,
      },
      appointmentCounts: {
        today: appointmentsToday,
      },
      healthStats: {
        totalDeclarations: totalCount,
        averageBMI: avgBMI,
        averageTemperature: avgTemp,
        symptomReports: symptomCount,
        mentalStateDistribution: mentalStates,
        fromDate: thirtyDaysAgo.toISOString().split('T')[0],
        toDate: today.toISOString().split('T')[0],
      },
    });
  } catch (error) {
    res.status(500).json({ message: 'Lỗi server', error: error.message });
  }
};
