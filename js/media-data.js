/**
 * ============================================================================
 * PREM BAHADUR RANA — COMPLETE VIDEO & PHOTO DOCUMENTATION CATALOG
 * ============================================================================
 * Static rendering only (no animations). Every video and photo displays its
 * filename, category, title, and technical explanation.
 * ============================================================================
 */

(function () {
  'use strict';

  /* ==========================================================================
     1. ALL HARDWARE & LABORATORY VIDEO DEMONSTRATIONS (11 VIDEOS)
     ========================================================================== */
  const VIDEO_DATA = [
    {
      id: 'vid-atv-pluto',
      src: 'video/ATV_test_pluto+.mp4',
      type: 'video/mp4',
      fileName: 'ATV_test_pluto+.mp4',
      title: 'Amateur TV (ATV) Digital Video Transmission via Pluto+ SDR',
      category: 'RF & SDR Communications',
      description: 'End-to-end digital amateur television (DATV) video transmission test using Pluto+ SDR, GNU Radio, and FFmpeg (H.264/MPEG-TS) over QPSK modulation with live signal reception and decoding.'
    },
    {
      id: 'vid-qfsk-pluto',
      src: 'video/QFSK_wireless_testing_pluto+.mp4',
      type: 'video/mp4',
      fileName: 'QFSK_wireless_testing_pluto+.mp4',
      title: 'QPSK / QFSK Wireless RF Link Testing (Pluto+ SDR)',
      category: 'RF & SDR Communications',
      description: 'Wireless modulation and constellation/link stability verification using Pluto+ SDR for high-rate satellite baseband and software-defined radio communication experiments.'
    },
    {
      id: 'vid-image-downlink-pluto',
      src: 'video/Image_data_downlink_pluto.webm',
      type: 'video/webm',
      fileName: 'Image_data_downlink_pluto.webm',
      title: 'Satellite Image Data Downlink via Pluto+ SDR',
      category: 'RF & SDR Communications',
      description: 'Testing over-the-air image packet transmission and ground-station reconstruction using Pluto+ SDR and GNU Radio for CubeSat payload data downlink.'
    },
    {
      id: 'vid-sensor-downlink-pluto',
      src: 'video/Sensor_data_downlink_pluto+.webm',
      type: 'video/webm',
      fileName: 'Sensor_data_downlink_pluto+.webm',
      title: 'Live Sensor Telemetry Downlink via Pluto+ SDR',
      category: 'RF & SDR Communications',
      description: 'Real-time transmission and ground-station reception of onboard satellite sensor telemetry packets tested over an SDR RF communication chain.'
    },
    {
      id: 'vid-cw-gmsk',
      src: 'video/CW_GMSK.mp4',
      type: 'video/mp4',
      fileName: 'CW_GMSK.mp4',
      title: 'CW Morse Beacon & GMSK Satellite Telemetry Testing',
      category: 'CubeSat RF & Comms',
      description: 'Laboratory verification of Continuous Wave (CW) Morse beacon keying and Gaussian Minimum Shift Keying (GMSK) modulated telemetry carrier on STM32WL55 for S2S-2 satellite communications.'
    },
    {
      id: 'vid-gfsk-testing',
      src: 'video/GFSK_testing.mp4',
      type: 'video/mp4',
      fileName: 'GFSK_testing.mp4',
      title: 'GFSK Modulation & AX.25 / G3RUH Link Testing',
      category: 'CubeSat RF & Comms',
      description: 'Testing Gaussian Frequency Shift Keying (GFSK) packet transmission, spectral stability, and ground-station demodulation on amateur UHF satellite frequencies.'
    },
    {
      id: 'vid-riscv-led-blink',
      src: 'video/RISC_V_LED_BLINK.mp4',
      type: 'video/mp4',
      fileName: 'RISC_V_LED_BLINK.gif (MP4)',
      title: 'RV32I RISC-V Pipelined Core LED Blink on FPGA',
      category: 'RISC-V & FPGA',
      description: 'Hardware demonstration of the custom five-stage pipelined RV32I RISC-V processor executing RISC-V assembly code on FPGA to toggle memory-mapped GPIO LED outputs.'
    },
    {
      id: 'vid-sv-ledblink',
      src: 'video/system_verilog_ledblink_test.mp4',
      type: 'video/mp4',
      fileName: 'system_verilog_ledblink_test.mp4',
      title: 'SystemVerilog / Verilog FPGA LED Blink Verification',
      category: 'RISC-V & FPGA',
      description: 'Board-level FPGA bring-up and clock/GPIO hardware test verifying synthesized SystemVerilog/Verilog RTL logic on development hardware.'
    },
    {
      id: 'vid-drag-sail',
      src: 'video/Drag_sail_test.mp4',
      type: 'video/mp4',
      fileName: 'Drag_sail_test.mov (MP4)',
      title: '0.5U Modular Drag Sail Deployment Test',
      category: 'Satellite Mechanisms',
      description: 'Mechanical deployment test of Nepal\'s compact, low-cost, low-power 0.5U modular drag sail payload developed for passive de-orbiting on NepaliSat-2.'
    },
    {
      id: 'vid-camera-pipeline',
      src: 'video/camera.webm',
      type: 'video/webm',
      fileName: 'camera.webm',
      title: 'Embedded Camera & OpenMV Data Pipeline Demo',
      category: 'Embedded Systems',
      description: 'Live capture and embedded camera interface test demonstrating frame acquisition and serial/SPI data handling for satellite imaging and edge vision pipelines.'
    },
    {
      id: 'vid-college-lab',
      src: 'assets/videos/college3.mp4',
      type: 'video/mp4',
      fileName: 'college3.mp4',
      title: 'Electronics & Communication Research Facility',
      category: 'Academic Environment',
      description: 'Campus and engineering laboratory overview at Khwopa Engineering College supporting undergraduate electronics, embedded systems, and computer vision project development.'
    }
  ];

  /* ==========================================================================
     2. COMPLETE PHOTO ARCHIVE (ALL UNIQUE WEB-COMPATIBLE PHOTOS WITH NAMES)
     ========================================================================== */
  const PHOTO_DATA = [
    // ------------------------------------------------------------------------
    // A. RISC-V, FPGA & TINY TAPEOUT ASIC
    // ------------------------------------------------------------------------
    {
      id: 'fpga-riscv-testing',
      src: 'images/FPGA_RISC_V_Testing.jpeg',
      fileName: 'FPGA_RISC_V_Testing.jpeg',
      category: 'RISC-V, FPGA & ASIC',
      title: 'RV32I RISC-V Testing on AMD/Xilinx Kria KV260 FPGA',
      description: 'Five-stage pipelined RV32I RISC-V processor running live on the AMD/Xilinx Kria KV260 FPGA platform with external USB-UART FTDI serial interface and laptop terminal output.'
    },
    {
      id: 'tinytapeout-gf180',
      src: 'images/Tinytapeout_gf180_RISC_V_manufacture.jpeg',
      fileName: 'Tinytapeout_gf180_RISC_V_manufacture.jpeg',
      category: 'RISC-V, FPGA & ASIC',
      title: 'Tiny Tapeout GF180MCU ASIC Die Micrograph (ttgf26a / tt_um_prem_pipeline_test)',
      description: 'Silicon wafer die photograph and floorplan tile map highlighting the fabricated Tiny Tapeout GF180MCU shuttle region (ttgf26a/tt_um_prem_pipeline_test) containing Prem Bahadur Rana\'s custom RV32I RISC-V processor.'
    },
    {
      id: 'riscv-block-vivado',
      src: 'images/RISC_V_block_vivado.webp',
      fileName: 'RISC_V_block_vivado.webp',
      category: 'RISC-V, FPGA & ASIC',
      title: 'Vivado Block Design for RV32I Pipeline Integration',
      description: 'AMD/Xilinx Vivado IP Integrator block diagram connecting Zynq UltraScale+ MPSoC clocks/reset to the custom RTL module pipeline_0 with UART, SPI (SCLK/MOSI/MISO), and GPIO pins.'
    },
    {
      id: 'vivado-sim-riscv',
      src: 'images/VIVADO_test_simulation_RISC_V.webp',
      fileName: 'VIVADO_test_simulation_RISC_V.webp',
      category: 'RISC-V, FPGA & ASIC',
      title: 'Vivado Behavioral Simulation Waveform (RV32I + Bootloader)',
      description: 'RTL behavioral simulation showing UART bootloader handshaking (ack_byte=0xF5, boot_tx_data=0x55), 5-stage pipeline modules (IF/ID, EX, MEM, WB, Hazard Unit), SPI master, and GPIO toggling.'
    },
    {
      id: 'risc-layout',
      src: 'images/RISC.jpeg',
      fileName: 'RISC.jpeg',
      category: 'RISC-V, FPGA & ASIC',
      title: 'RV32I 5-Stage Processor ASIC Layout View',
      description: 'Physical layout visualization of the synthesizable 32-bit RV32I pipelined processor prepared via OpenLane / OpenROAD for Tiny Tapeout GF180MCU.'
    },

    // ------------------------------------------------------------------------
    // B. PCB DESIGN & EPDM QUAD-MAGNETOMETER HARDWARE
    // ------------------------------------------------------------------------
    {
      id: 'pcb-4layer-s2s',
      src: 'images/PCB_designed_4layer_S2S.png',
      fileName: 'PCB_designed_4layer_S2S.png',
      category: 'PCB & EPDM Hardware',
      title: '4-Layer S2S Quad-Mag Flight PCB (Top & Bottom)',
      description: 'Custom 4-layer CubeSat payload PCB designed by Prem Bahadur Rana featuring four corner magnetometer footprints, PC/104 stack connector, STM32 microcontroller, crystal, and micro-USB.'
    },
    {
      id: 'epdm-board-top',
      src: 'images/EPDM_Board_top.jpeg',
      fileName: 'EPDM_Board_top.jpeg',
      category: 'PCB & EPDM Hardware',
      title: 'EPDM Flight Board (Top Layer)',
      description: 'Populated Slippers2Sat EPDM printed circuit board integrating four PNI RM3100 geomagnetometer sensors (12 channels) with STM32F103.'
    },
    {
      id: 'epdm-board-bottom',
      src: 'images/EPDM_board_bottom.jpeg',
      fileName: 'EPDM_board_bottom.jpeg',
      category: 'PCB & EPDM Hardware',
      title: 'EPDM Flight Board (Bottom Layer)',
      description: 'Bottom side of the EPDM flight PCB housing the Micron MT25QL 1Gb NOR Flash memory for onboard seismo-electromagnetic waveform logging.'
    },
    {
      id: 'epdm-bbm',
      src: 'images/EPDM_BBM.jpeg',
      fileName: 'EPDM_BBM.jpeg',
      category: 'PCB & EPDM Hardware',
      title: 'EPDM Breadboard Model (BBM)',
      description: 'Functional breadboard prototype verifying power rails, SPI sensor communication, and acquisition timing prior to flight PCB fabrication.'
    },
    {
      id: 'quad-mag-bbm',
      src: 'images/Quad_mag_BBM.jpeg',
      fileName: 'Quad_mag_BBM.jpeg',
      category: 'PCB & EPDM Hardware',
      title: 'Quad-Mag 4-Sensor Breadboard Array',
      description: 'Benchtop configuration of the non-boom quad-magnetometer array used to evaluate Undetermined Blind Source Separation (UBSS) noise suppression.'
    },
    {
      id: 'epdm-weight',
      src: 'images/EPDM_weight.jpeg',
      fileName: 'EPDM_weight.jpeg',
      category: 'PCB & EPDM Hardware',
      title: 'EPDM Payload Mass Budget Measurement',
      description: 'Precision analytical balance verification ensuring the populated EPDM payload board complies with strict 1U CubeSat mass limits.'
    },
    {
      id: 'epdm1-arch',
      src: 'images/epdm1.png',
      fileName: 'epdm1.png',
      category: 'PCB & EPDM Hardware',
      title: 'EPDM Non-Boom Quad-Mag Architecture Diagram',
      description: 'Spatial geometry of the four PNI RM3100 sensors arranged on the 1U CubeSat board to separate ambient seismo-magnetic fields from internal spacecraft magnetic dipole noise.'
    },
    {
      id: 'boot-calib',
      src: 'images/boot.jpeg',
      fileName: 'boot.jpeg',
      category: 'PCB & EPDM Hardware',
      title: 'Thin-Shell Ellipsoid Calibration Output',
      description: 'Thin-shell magnetometer calibration results correcting hard-iron and soft-iron distortions into calibrated orthogonal geomagnetic vectors.'
    },

    // ------------------------------------------------------------------------
    // C. RF TELEMETRY, PLUTO+ SDR & GROUND STATION
    // ------------------------------------------------------------------------
    {
      id: 'pluto-sdr-testing',
      src: 'images/PLUTO_SDR_testing.jpeg',
      fileName: 'PLUTO_SDR_testing.jpeg',
      category: 'RF & Pluto+ SDR',
      title: 'Pluto+ SDR, S2S-2 FlatSat & Spectrum Analyzer Bench',
      description: 'RF laboratory setup testing the Pluto+ SDR (2RX/2TX Gigabit Ethernet) alongside the CUBUS v3 flat-sat avionics stack and GW INSTEK GSP-730 spectrum analyzer centered on the UHF amateur satellite band (~437.3 MHz).'
    },
    {
      id: 'rf-testing-1',
      src: 'images/RF_testing.jpeg',
      fileName: 'RF_testing.jpeg',
      category: 'RF & Pluto+ SDR',
      title: 'UHF Transceiver RF Bench Characterization',
      description: 'Measuring UHF downlink transmitter carrier stability, output power, and harmonic suppression on the RF test bench.'
    },
    {
      id: 'rf-testing-2',
      src: 'images/RF_Testing.jpeg',
      fileName: 'RF_Testing.jpeg',
      category: 'RF & Pluto+ SDR',
      title: 'GMSK / GFSK Modulator Signal Test',
      description: 'Evaluating GMSK and GFSK modulation envelopes, symbol timing, and G3RUH scrambling for STM32WL55 satellite communication boards.'
    },
    {
      id: 'ground-station-test',
      src: 'images/Ground_Station_test.jpeg',
      fileName: 'Ground_Station_test.jpeg',
      category: 'RF & Pluto+ SDR',
      title: 'Ground Station Packet Reception & Antenna Test',
      description: 'Testing two-way UHF satellite ground-station communication, AX.25 packet decoding, and antenna matching.'
    },

    // ------------------------------------------------------------------------
    // D. HELMHOLTZ COIL & GEOMAGNETIC CALIBRATION
    // ------------------------------------------------------------------------
    {
      id: 'helmholtz-coil-test',
      src: 'images/Helmholtz_coil_test.jpeg',
      fileName: 'Helmholtz_coil_test.jpeg',
      category: 'Helmholtz Coil',
      title: 'Triaxial Helmholtz Coil Calibration Cage',
      description: 'Controlled uniform magnetic-field test cage used to calibrate the EPDM quad-magnetometer sensors for Slippers2Sat.'
    },
    {
      id: 'helmholtz-coil-test-2',
      src: 'images/HelmHotz_coil_test.jpeg',
      fileName: 'HelmHotz_coil_test.jpeg',
      category: 'Helmholtz Coil',
      title: 'Helmholtz Coil Dynamic Field Excitation Test',
      description: 'Evaluating Quad-Mag sensor array frequency response across Ultra-Low Frequency (<3 Hz) seismo-electromagnetic bands inside the coil.'
    },
    {
      id: 'coil-test-helm',
      src: 'images/Coil_test_helm.jpeg',
      fileName: 'Coil_test_helm.jpeg',
      category: 'Helmholtz Coil',
      title: 'Magnetometer Linearity & Cross-Axis Test',
      description: 'Checking sensor axis orthogonality, linearity, and magnetic dipole cancellation under stepped Helmholtz coil currents.'
    },
    {
      id: 'test-coil',
      src: 'images/test_coil.jpeg',
      fileName: 'test_coil.jpeg',
      category: 'Helmholtz Coil',
      title: 'Coil Current vs. Magnetic Field Calibration',
      description: 'Characterizing the Helmholtz coil transfer coefficient (nT/mA) against calibrated reference magnetic measurements.'
    },

    // ------------------------------------------------------------------------
    // E. SLIPPERS2SAT (S2S) & S2S-2 CUBESAT MISSIONS
    // ------------------------------------------------------------------------
    {
      id: 'assemble-s2s',
      src: 'images/Assemble_S2S.png',
      fileName: 'Assemble_S2S.png',
      category: 'Slippers2Sat & S2S-2',
      title: 'Slippers2Sat (S2S) 1U CubeSat CAD Assembly',
      description: '3D Fusion 360 structural and subsystem CAD assembly of Nepal\'s Slippers2Sat 1U educational CubeSat.'
    },
    {
      id: 's2s-logo',
      src: 'images/s2s_logo.png',
      fileName: 's2s_logo.png',
      category: 'Slippers2Sat & S2S-2',
      title: 'Slippers2Sat (S2S) Mission Emblem',
      description: 'Official mission patch for Nepal\'s Slippers2Sat 1U CubeSat program led by Antarikchya Pratisthan Nepal (APN).'
    },
    {
      id: 's10-harness',
      src: 'images/s10.png',
      fileName: 's10.png',
      category: 'Slippers2Sat & S2S-2',
      title: 'CubeSat Flight Model Harnessing Inspection',
      description: 'Quality assurance inspection of internal wire routing, insulation, and subsystem bus connectors on the 1U chassis.'
    },
    {
      id: 's11-wiring',
      src: 'images/s11.jpg',
      fileName: 's11.jpg',
      category: 'Slippers2Sat & S2S-2',
      title: '1U CubeSat Structural Integration & Wiring',
      description: 'Internal bus routing, stacked boards, and mechanical harnessing inside the aluminum 1U CubeSat structure.'
    },
    {
      id: 'p2-telemetry',
      src: 'images/p2.webp',
      fileName: 'p2.webp',
      category: 'Slippers2Sat & S2S-2',
      title: 'Satellite Subsystem Checkout & Telemetry Verification',
      description: 'Diagnostic checkout verifying power rails, current consumption, and beacon telemetry transmissions.'
    },
    {
      id: 's2s-team-1',
      src: 'images/S2S_team.jpeg',
      fileName: 'S2S_team.jpeg',
      category: 'Slippers2Sat & S2S-2',
      title: 'Slippers2Sat Engineering & Student Team',
      description: 'APN engineers, mentors, and middle-school student fellows at Navodaya Space Systems Laboratory (SSL).'
    },
    {
      id: 's2s-team-2',
      src: 'images/S2S_Team.jpeg',
      fileName: 'S2S_Team.jpeg',
      category: 'Slippers2Sat & S2S-2',
      title: 'S2S Research Fellows During Flight Integration',
      description: 'Core payload and avionics engineering team during cleanroom flight hardware integration at Navodaya SSL.'
    },
    {
      id: 's2s-team-3',
      src: 'images/S2S_team.jpg',
      fileName: 'S2S_team.jpg',
      category: 'Slippers2Sat & S2S-2',
      title: 'S2S Pre-Shipment Team Review',
      description: 'Engineering team reviewing flight checklists, subsystem tests, and mass budgets prior to launch delivery.'
    },
    {
      id: 's7-ceremony',
      src: 'images/s7.jpeg',
      fileName: 's7.jpeg',
      category: 'Slippers2Sat & S2S-2',
      title: 'Slippers2Sat Mission Milestone & Fellowship Event',
      description: 'Group portrait of APN leadership, engineering mentors (including Prem Bahadur Rana), partners, and S2S student fellows.'
    },
    {
      id: 's8-mentors',
      src: 'images/s8.jpeg',
      fileName: 's8.jpeg',
      category: 'Slippers2Sat & S2S-2',
      title: 'Navodaya SSL Mentors & S2S Student Fellows',
      description: 'Prem Bahadur Rana with APN mentors and middle-school CubeSat fellows in front of the SSL lab planning whiteboard and cleanroom enclosure.'
    },
    {
      id: 's2s-chepang',
      src: 'images/S2S_student_chepang.webp',
      fileName: 'S2S_student_chepang.webp',
      category: 'Slippers2Sat & S2S-2',
      title: 'Indigenous & Marginalized Youth CubeSat Fellowship',
      description: 'Supporting Grade 7–8 scholarship students from Chepang, Tamang, and underserved communities in satellite engineering.'
    },
    {
      id: 'outreach-classroom-cubesat',
      src: 'images/4fd42ff5-f90d-4d9f-8fdc-76b350048549.jpeg',
      fileName: '4fd42ff5-f90d-4d9f-8fdc-76b350048549.jpeg',
      category: 'Slippers2Sat & S2S-2',
      title: '1U CubeSat Classroom STEM Demonstration',
      description: 'Introducing secondary school students to CubeSat structural engineering and space technology during an APN educational outreach session.'
    },
    {
      id: 'apn-team',
      src: 'images/APN_team.jpeg',
      fileName: 'APN_team.jpeg',
      category: 'Slippers2Sat & S2S-2',
      title: 'Antarikchya Pratisthan Nepal (APN) Team',
      description: 'Research fellows and engineers at Antarikchya Pratisthan Nepal working on Nepal\'s small-satellite programs.'
    },
    {
      id: 'ardc',
      src: 'images/ARDC.jpeg',
      fileName: 'ARDC.jpeg',
      category: 'Slippers2Sat & S2S-2',
      title: 'Amateur Radio Digital Communications (ARDC) Partnership',
      description: 'ARDC grant partnership supporting amateur radio digital communications and student satellite education on S2S / S2S-2.'
    },
    {
      id: 'navodaya-logo',
      src: 'images/Novadayaschool_logo.jpeg',
      fileName: 'Novadayaschool_logo.jpeg',
      category: 'Slippers2Sat & S2S-2',
      title: 'Navodaya School / Space Systems Lab Partner',
      description: 'Host educational institution for the Navodaya Space Systems Laboratory (SSL) cleanroom and student CubeSat fellowship.'
    },

    // ------------------------------------------------------------------------
    // F. CLEANROOM & FFU INFRASTRUCTURE
    // ------------------------------------------------------------------------
    {
      id: 'ffu',
      src: 'images/FFU.jpeg',
      fileName: 'FFU.jpeg',
      category: 'Cleanroom & FFU',
      title: 'Custom Fan Filter Unit (FFU) Installation',
      description: 'Centrifugal laminar-flow Fan Filter Unit with H14 HEPA filtration engineered for the low-cost Slippers2Sat assembly cleanroom.'
    },
    {
      id: 'clean-room',
      src: 'images/Clean_Room.jpeg',
      fileName: 'Clean_Room.jpeg',
      category: 'Cleanroom & FFU',
      title: 'Low-Cost S2S Cleanroom Enclosure',
      description: 'Positive-pressure cleanroom structure built at Navodaya SSL to protect flight optics, solar panels, and PCBs during CubeSat integration.'
    },
    {
      id: 'clean-room-test',
      src: 'images/Clean_room_test.jpeg',
      fileName: 'Clean_room_test.jpeg',
      category: 'Cleanroom & FFU',
      title: 'Cleanroom Airflow & Positive Pressure Verification',
      description: 'Testing laminar airflow velocity and positive pressure differential (>15 Pa) inside the Navodaya SSL cleanroom.'
    },
    {
      id: 'clean-room-testing-webp',
      src: 'images/clean_room_testing.webp',
      fileName: 'clean_room_testing.webp',
      category: 'Cleanroom & FFU',
      title: 'Cleanroom Particulate & Environmental Diagnostics',
      description: 'Monitoring particulate counts, temperature, and relative humidity during flight-readiness cleanroom qualification.'
    },
    {
      id: 's5-cleanroom-microscope',
      src: 'images/s5.jpeg',
      fileName: 's5.jpeg',
      category: 'Cleanroom & FFU',
      title: 'Cleanroom ESD Microscope Soldering & Inspection',
      description: 'Precision inspection and assembly of flight-grade hardware inside the S2S cleanroom wearing ESD gloves, mask, hairnet, and lab coat.'
    },
    {
      id: 'hepa-filter-panel',
      src: 'images/78007bbe-537e-4701-ae98-84590835ffd4.jpeg',
      fileName: '78007bbe-537e-4701-ae98-84590835ffd4.jpeg',
      category: 'Cleanroom & FFU',
      title: 'Pleated HEPA Filtration Panel for Custom FFU',
      description: 'High-efficiency pleated HEPA filter element procured and sealed for the low-cost satellite cleanroom Fan Filter Unit.'
    },
    {
      id: 'hvac-ducting',
      src: 'images/5eafe59d-610e-45be-bc6d-5acdaf075967.jpeg',
      fileName: '5eafe59d-610e-45be-bc6d-5acdaf075967.jpeg',
      category: 'Cleanroom & FFU',
      title: 'Cleanroom Ventilation Air Ducting',
      description: 'Flexible aluminum HVAC air ducting installed for cleanroom intake air routing and positive-pressure maintenance.'
    },
    {
      id: 'corsi-rosenthal-ref',
      src: 'images/d6439952-d3ec-45cb-a127-88a9fd4b2c5f.jpeg',
      fileName: 'd6439952-d3ec-45cb-a127-88a9fd4b2c5f.jpeg',
      category: 'Cleanroom & FFU',
      title: 'Low-Cost Air Filtration Reference (Corsi-Rosenthal Design)',
      description: 'Engineering reference diagram evaluated during early low-cost particulate filtration planning for resource-constrained lab environments.'
    },

    // ------------------------------------------------------------------------
    // G. SOLDERING & STUDENT LAB TRAINING
    // ------------------------------------------------------------------------
    {
      id: 'soldering',
      src: 'images/Soldering.jpeg',
      fileName: 'Soldering.jpeg',
      category: 'Soldering & Lab Training',
      title: 'Precision SMD Soldering Under Microscope',
      description: 'High-reliability surface-mount soldering and joint inspection under digital microscope magnification for flight PCBs.'
    },
    {
      id: 'soldering-practice',
      src: 'images/Soldering_practice.jpeg',
      fileName: 'Soldering_practice.jpeg',
      category: 'Soldering & Lab Training',
      title: 'Student Soldering Practicum',
      description: 'Hands-on training session teaching student fellows thermal control, flux cleaning, and reliable solder joint workmanship.'
    },
    {
      id: 'epdm-student-smd',
      src: 'images/EPDM_Student.jpeg',
      fileName: 'EPDM_Student.jpeg',
      category: 'Soldering & Lab Training',
      title: 'SMD Placement on 4-Layer S2S Quad-Mag PCB',
      description: 'Student fellow placing fine-pitch surface-mount components on the black 4-layer S2S EPDM PCB under digital microscope magnification.'
    },
    {
      id: 'flux-cleaning-pcb',
      src: 'images/b76773e0-763c-4712-9a70-daea91057acf.jpeg',
      fileName: 'b76773e0-763c-4712-9a70-daea91057acf.jpeg',
      category: 'Soldering & Lab Training',
      title: 'Post-Solder Flux Cleaning & Microscope Inspection',
      description: 'Cleaning flux residue from the populated 4-layer EPDM PCB while verifying solder bridges and pin alignment on the microscope screen.'
    },
    {
      id: 'epdm-student-1',
      src: 'images/EPDM_Student1.jpeg',
      fileName: 'EPDM_Student1.jpeg',
      category: 'Soldering & Lab Training',
      title: 'Student Cleanroom ESD Practicum',
      description: 'Training students on ESD grounding protocols and flight hardware handling inside the Navodaya SSL cleanroom.'
    },
    {
      id: 'epdm-student-bbm',
      src: 'images/EPDM_Student_BBM.jpeg',
      fileName: 'EPDM_Student_BBM.jpeg',
      category: 'Soldering & Lab Training',
      title: 'Student Breadboard Model Verification',
      description: 'Students verifying microcontroller logic levels and sensor interfaces on the EPDM breadboard prototype.'
    },
    {
      id: 'epdm-student-solder',
      src: 'images/EPDM_Student_Solder.jpeg',
      fileName: 'EPDM_Student_Solder.jpeg',
      category: 'Soldering & Lab Training',
      title: 'One-on-One PCB Soldering Mentorship',
      description: 'Mentoring student fellows through component placement and through-hole/SMD soldering.'
    },
    {
      id: 's3-quadmag-bbm-student',
      src: 'images/s3.jpeg',
      fileName: 's3.jpeg',
      category: 'Soldering & Lab Training',
      title: 'Student Wiring 4x PNI RM3100 Breadboard Array',
      description: 'Student assembling the four-channel PNI RM3100 magnetometer breadboard prototype with ST-Link programmer while wearing ESD gloves.'
    },
    {
      id: 's4-multimeter-debug',
      src: 'images/s4.jpeg',
      fileName: 's4.jpeg',
      category: 'Soldering & Lab Training',
      title: 'Multimeter Continuity & Camera Board Debugging',
      description: 'Hands-on continuity testing and logic-analyzer debugging of an embedded camera payload board on an ESD workbench.'
    },
    {
      id: 's9-current-sensor',
      src: 'images/s9.jpeg',
      fileName: 's9.jpeg',
      category: 'Soldering & Lab Training',
      title: 'ACS712 Current Sensor & Microcontroller Interfacing',
      description: 'Student learning analog current-sensor wiring and microcontroller ADC readout for satellite electrical power system (EPS) monitoring.'
    },
    {
      id: 'student-sensor-lab',
      src: 'images/56baabe3-444c-4798-a009-05e26eb48705.jpeg',
      fileName: '56baabe3-444c-4798-a009-05e26eb48705.jpeg',
      category: 'Soldering & Lab Training',
      title: 'Embedded Sensor Interfacing Workshop',
      description: 'Practical microcontroller sensor interfacing and serial data readout training at the APN laboratory.'
    },

    // ------------------------------------------------------------------------
    // H. COMPUTER VISION & AGRICULTURAL ROBOTICS
    // ------------------------------------------------------------------------
    {
      id: 'fruits-team',
      src: 'assets/images/c71fde13-9989-4a4e-9d24-01547286e1d4.jpeg',
      fileName: 'c71fde13-9989-4a4e-9d24-01547286e1d4.jpeg',
      category: 'Computer Vision & AI',
      title: 'Final-Year Project Team & Automated Fruit Sorting Rig',
      description: 'Prem Bahadur Rana and engineering teammates presenting the automated fresh/rotten fruit detection and sorting conveyor machine at Khwopa Engineering College.'
    },
    {
      id: 'fruits',
      src: 'images/fruits.png',
      fileName: 'fruits.png',
      category: 'Computer Vision & AI',
      title: 'YOLO Object Detection Output (Fresh vs. Rotten)',
      description: 'Multi-class bounding box detection distinguishing fresh and rotten apples and tomatoes using YOLO.'
    },
    {
      id: 'college-project-ai',
      src: 'images/Colege_Project_AI.jpg',
      fileName: 'Colege_Project_AI.jpg',
      category: 'Computer Vision & AI',
      title: 'Automated Conveyor Sorting Prototype',
      description: 'Mechatronic conveyor system built at Khwopa Engineering College running real-time vision inference on Raspberry Pi.'
    },
    {
      id: 'sorting-project-ai-college',
      src: 'images/sorting_project_AI_college.jpg',
      fileName: 'sorting_project_AI_college.jpg',
      category: 'Computer Vision & AI',
      title: 'Dual-Camera Inspection & Diverter System',
      description: 'Full conveyor assembly integrating inspection cameras, servo diverter actuation, and separate fresh/rotten collection bins.'
    },
    {
      id: 'sorting-machine-college',
      src: 'images/solting_machine_college.jpeg',
      fileName: 'solting_machine_college.jpeg',
      category: 'Computer Vision & AI',
      title: 'Stepper Motor & Conveyor Belt Mechanics',
      description: 'Mechanical frame and stepper-motor roller drive maintaining steady belt velocity during real-time camera inspection.'
    },
    {
      id: 'college-result-ai-1',
      src: 'images/College_result_AI.jpeg',
      fileName: 'College_result_AI.jpeg',
      category: 'Computer Vision & AI',
      title: 'Precision-Recall & F1 Benchmark Curves',
      description: 'Evaluation curves comparing Faster R-CNN, DETR, YOLOv8, and YOLOv12S for fresh and rotten produce classification.'
    },
    {
      id: 'college-result-ai-2',
      src: 'images/College_Result_AI.jpeg',
      fileName: 'College_Result_AI.jpeg',
      category: 'Computer Vision & AI',
      title: 'Object Detection Model Comparison Results',
      description: 'Comparative accuracy metrics highlighting YOLOv12S performance across apples and tomatoes.'
    },
    {
      id: 'ai-college-result-1',
      src: 'images/AI_college_Result.jpeg',
      fileName: 'AI_college_Result.jpeg',
      category: 'Computer Vision & AI',
      title: 'Classification Confusion Matrix',
      description: 'Class-by-class confusion matrix verifying separation accuracy between fresh and rotten fruit categories.'
    },
    {
      id: 'ai-result-college-2',
      src: 'images/AI_Result_college.jpeg',
      fileName: 'AI_Result_college.jpeg',
      category: 'Computer Vision & AI',
      title: 'Edge Inference Performance Metrics',
      description: 'Inference latency and detection results evaluated for real-time Raspberry Pi conveyor deployment.'
    },
    {
      id: 'result1-college',
      src: 'images/result1_college.jpeg',
      fileName: 'result1_college.jpeg',
      category: 'Computer Vision & AI',
      title: 'Training Loss & Validation Convergence Graphs',
      description: 'Bounding-box regression and classification loss convergence plots across model training epochs.'
    },

    // ------------------------------------------------------------------------
    // I. DHARAN SPACE & E-CUBE STEM BOOTCAMP (ALL WEB-COMPATIBLE PHOTOS)
    // ------------------------------------------------------------------------
    {
      id: 'd1',
      src: 'images/dharan_bootcam/d1.jpg',
      fileName: 'dharan_bootcam/d1.jpg',
      category: 'Dharan Bootcamp',
      title: 'Dharan Space Bootcamp Opening Session',
      description: 'Kickoff of the intensive hands-on CubeSat and CanSat space technology training for secondary school students in Dharan, Nepal.'
    },
    {
      id: 'd2',
      src: 'images/dharan_bootcam/d2.jpg',
      fileName: 'dharan_bootcam/d2.jpg',
      category: 'Dharan Bootcamp',
      title: 'Satellite Systems & Telemetry Lecture',
      description: 'Teaching small-satellite subsystems, atmospheric sensors, and RF telemetry fundamentals to participating students.'
    },
    {
      id: 'd3',
      src: 'images/dharan_bootcam/d3.jpg',
      fileName: 'dharan_bootcam/d3.jpg',
      category: 'Dharan Bootcamp',
      title: 'CanSat Chassis Structural Assembly',
      description: 'Guiding students through mechanical airframe assembly, standoffs, and sensor mounting.'
    },
    {
      id: 'd4',
      src: 'images/dharan_bootcam/d4.jpg',
      fileName: 'dharan_bootcam/d4.jpg',
      category: 'Dharan Bootcamp',
      title: 'Sensor Wiring & Soldering Practicum',
      description: 'Hands-on electronics session interfacing BMP180 pressure sensors, IMUs, and radio transmitters.'
    },
    {
      id: 'd5',
      src: 'images/dharan_bootcam/d5.jpg',
      fileName: 'dharan_bootcam/d5.jpg',
      category: 'Dharan Bootcamp',
      title: 'Parachute Canopy Sizing & Rigging',
      description: 'Calculating descent velocity and rigging recovery parachutes for CanSat drop testing.'
    },
    {
      id: 'd6',
      src: 'images/dharan_bootcam/d6.jpg',
      fileName: 'dharan_bootcam/d6.jpg',
      category: 'Dharan Bootcamp',
      title: 'CanSat Drop Tower Launch Test',
      description: 'Releasing student-built CanSat payloads from height to test parachute deployment and live telemetry links.'
    },
    {
      id: 'd7',
      src: 'images/dharan_bootcam/d7.jpg',
      fileName: 'dharan_bootcam/d7.jpg',
      category: 'Dharan Bootcamp',
      title: 'Live Ground Station Telemetry Decoding',
      description: 'Monitoring real-time barometric altitude, temperature, and acceleration packets received over radio.'
    },
    {
      id: 'd8',
      src: 'images/dharan_bootcam/d8.jpg',
      fileName: 'dharan_bootcam/d8.jpg',
      category: 'Dharan Bootcamp',
      title: 'Student Subsystem Integration & Troubleshooting',
      description: 'Collaborative debugging of power rails, microcontroller code, and telemetry links.'
    },
    {
      id: 'd9',
      src: 'images/dharan_bootcam/d9.jpg',
      fileName: 'dharan_bootcam/d9.jpg',
      category: 'Dharan Bootcamp',
      title: 'Pre-Drop Flight Readiness Check',
      description: 'Verifying battery levels, structural integrity, and radio lock before field drop trials.'
    },
    {
      id: 'd10',
      src: 'images/dharan_bootcam/d10.jpg',
      fileName: 'dharan_bootcam/d10.jpg',
      category: 'Dharan Bootcamp',
      title: 'Field Drop Demonstration in Dharan',
      description: 'Outdoor CanSat flight demonstration with live ground-station reception.'
    },
    {
      id: 'd11',
      src: 'images/dharan_bootcam/d11.jpg',
      fileName: 'dharan_bootcam/d11.jpg',
      category: 'Dharan Bootcamp',
      title: 'Flight Telemetry Plotting & Debrief',
      description: 'Analyzing recorded altitude-vs-time profiles and terminal descent velocity with student teams.'
    },
    {
      id: 'd12',
      src: 'images/dharan_bootcam/d12.jpg',
      fileName: 'dharan_bootcam/d12.jpg',
      category: 'Dharan Bootcamp',
      title: 'Dharan Bootcamp Certificate Ceremony',
      description: 'Closing ceremony recognizing student participants upon completing the E-Cube and CanSat program.'
    },
    {
      id: 'd13',
      src: 'images/dharan_bootcam/d13.jpg',
      fileName: 'dharan_bootcam/d13.jpg',
      category: 'Dharan Bootcamp',
      title: 'Post-Recovery Payload Inspection',
      description: 'Checking CanSat electronics and mounting brackets following parachute touchdown.'
    },
    {
      id: 'd14',
      src: 'images/dharan_bootcam/d14.jpg',
      fileName: 'dharan_bootcam/d14.jpg',
      category: 'Dharan Bootcamp',
      title: 'Hands-On Embedded Debugging with Students',
      description: 'Guiding student teams through UART debugging and sensor calibration during the workshop.'
    },
    {
      id: 'd15',
      src: 'images/dharan_bootcam/d15.jpg',
      fileName: 'dharan_bootcam/d15.jpg',
      category: 'Dharan Bootcamp',
      title: 'Ground Station Antenna Setup & Tuning',
      description: 'Preparing directional UHF/VHF receiving antennas for field telemetry tracking.'
    },
    {
      id: 'd16',
      src: 'images/dharan_bootcam/d16.jpg',
      fileName: 'dharan_bootcam/d16.jpg',
      category: 'Dharan Bootcamp',
      title: 'Dharan Bootcamp Group Portrait',
      description: 'Instructors and participating secondary-school students at the conclusion of the Dharan training.'
    },
    {
      id: 'img2805',
      src: 'images/dharan_bootcam/IMG_2805.jpg',
      fileName: 'dharan_bootcam/IMG_2805.jpg',
      category: 'Dharan Bootcamp',
      title: 'Parachute Canopy Inflation & Descent',
      description: 'Capturing stable terminal parachute descent during Dharan CanSat field trials.'
    },
    {
      id: 'img3108',
      src: 'images/dharan_bootcam/IMG_3108.jpg',
      fileName: 'dharan_bootcam/IMG_3108.jpg',
      category: 'Dharan Bootcamp',
      title: 'Field Payload Recovery',
      description: 'Recovering the landed CanSat payload after successful parachute descent.'
    },
    {
      id: 'dharan-20240125',
      src: 'images/dharan_bootcam/20240125_120045.jpg',
      fileName: 'dharan_bootcam/20240125_120045.jpg',
      category: 'Dharan Bootcamp',
      title: 'Dharan Workshop Day 1 — Electronics Bench',
      description: 'Initial electronics assembly and sensor introduction session during the January 2024 Dharan bootcamp.'
    },
    {
      id: 'dharan-20240127',
      src: 'images/dharan_bootcam/20240127_161429.jpg',
      fileName: 'dharan_bootcam/20240127_161429.jpg',
      category: 'Dharan Bootcamp',
      title: 'Dharan Workshop Day 3 — Integration & Testing',
      description: 'Final integration and outdoor testing preparations with student teams in Dharan.'
    },
    {
      id: 'dharan-img2966',
      src: 'images/dharan_bootcam/IMG_2966.webp',
      fileName: 'dharan_bootcam/IMG_2966.webp',
      category: 'Dharan Bootcamp',
      title: 'Dharan CanSat Hardware Assembly Snapshot',
      description: 'Students working on CanSat electronics and payload integration during the workshop.'
    },
    {
      id: 'dharan-p1',
      src: 'images/dharan_bootcam/p1.jpg',
      fileName: 'dharan_bootcam/p1.jpg',
      category: 'Dharan Bootcamp',
      title: 'Dharan Field Testing Preparation (p1)',
      description: 'Preparing CanSat modules and student teams ahead of outdoor flight testing.'
    },

    // ------------------------------------------------------------------------
    // J. ACADEMIC LABS & PROFILE
    // ------------------------------------------------------------------------
    {
      id: 'prem',
      src: 'images/prem.jpg',
      fileName: 'prem.jpg',
      category: 'Academic Labs',
      title: 'Prem Bahadur Rana',
      description: 'Electronics and Communication Engineer & Satellite Research Engineer at Antarikchya Pratisthan Nepal (APN).'
    },
    {
      id: 'college1',
      src: 'images/college1.jpeg',
      fileName: 'college1.jpeg',
      category: 'Academic Labs',
      title: 'Khwopa Engineering College',
      description: 'Department of Electronics and Communication Engineering, Khwopa Engineering College, Bhaktapur, Nepal (B.E., 2018–2023).'
    }
  ];

  /* ==========================================================================
     DOM RENDERING & CONTROLLER LOGIC (STATIC GRID — NO ANIMATIONS)
     ========================================================================== */

  const INITIAL_ALL_COUNT = 12;
  let currentCategory = 'all';
  let showingAll = false;

  // 1. Render All Video Demonstrations with File Name & Explanation
  function renderVideos() {
    const container = document.getElementById('videos-container');
    if (!container) return;

    container.innerHTML = '';
    VIDEO_DATA.forEach((vid) => {
      const card = document.createElement('div');
      card.className = 'video-item';
      card.innerHTML = `
        <div class="video-player-wrap">
          <video controls preload="metadata" playsinline>
            <source src="${vid.src}" type="${vid.type}">
            Your browser does not support HTML5 video playback.
          </video>
        </div>
        <div class="video-category">${vid.category}</div>
        <h3>${vid.title}</h3>
        <div class="media-filename">File: ${vid.fileName}</div>
        <p>${vid.description}</p>
      `;
      container.appendChild(card);
    });
  }

  // 2. Render Static Photo Grid with File Name & Explanation
  function renderPhotoGrid(filterCat, expandAll) {
    const grid = document.getElementById('photo-grid');
    const footer = document.getElementById('gallery-footer');
    if (!grid) return;

    currentCategory = filterCat || 'all';
    showingAll = Boolean(expandAll);

    const filtered = currentCategory === 'all'
      ? PHOTO_DATA
      : PHOTO_DATA.filter((p) => p.category === currentCategory);

    const visibleItems = (currentCategory === 'all' && !showingAll)
      ? filtered.slice(0, INITIAL_ALL_COUNT)
      : filtered;

    grid.innerHTML = '';
    visibleItems.forEach((photo) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'photo-card';
      card.addEventListener('click', () => {
        if (window.openLightbox) {
          window.openLightbox(photo.src, photo.title, photo.description, photo.fileName);
        }
      });

      card.innerHTML = `
        <img src="${photo.src}" alt="${photo.title}" loading="lazy">
        <div class="photo-card-caption">
          <div class="photo-card-cat">${photo.category}</div>
          <div class="photo-card-title">${photo.title}</div>
          <div class="media-filename">${photo.fileName}</div>
          <div class="photo-card-desc">${photo.description}</div>
        </div>
      `;
      grid.appendChild(card);
    });

    if (footer) {
      footer.innerHTML = '';
      const countText = document.createElement('span');
      countText.textContent = `Showing ${visibleItems.length} of ${filtered.length} photos`;
      footer.appendChild(countText);

      if (currentCategory === 'all' && filtered.length > INITIAL_ALL_COUNT) {
        const toggleBtn = document.createElement('button');
        toggleBtn.type = 'button';
        toggleBtn.className = 'btn-simple';
        toggleBtn.textContent = showingAll ? 'Show fewer photos' : `Show all ${filtered.length} photos`;
        toggleBtn.addEventListener('click', () => {
          renderPhotoGrid('all', !showingAll);
        });
        footer.appendChild(toggleBtn);
      }
    }
  }

  // 3. Category Filter Buttons
  function initPhotoFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    if (!filterBtns || filterBtns.length === 0) return;

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const cat = btn.getAttribute('data-filter');
        renderPhotoGrid(cat, true);
      });
    });
  }

  window.VIDEO_DATA = VIDEO_DATA;
  window.PHOTO_DATA = PHOTO_DATA;
  window.renderPhotoGrid = renderPhotoGrid;

  function initMedia() {
    renderVideos();
    renderPhotoGrid('all', false);
    initPhotoFilters();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initMedia);
  } else {
    initMedia();
  }
})();
