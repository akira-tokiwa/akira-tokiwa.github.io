/**
 * Unitree G1-scale (1.27 m, ~34 kg, 21 actuated DoF) articulated humanoid MJCF
 * and a 50 Hz closed-loop Capture-Point / Raibert whole-body balance & gait controller
 * running on real 500 Hz MuJoCo rigid-body contact physics (no mocap/weld cheats).
 */

export type GaitMode = 'walk' | 'stand'

export const G1_MJCF = `<mujoco model="unitree_g1_portal">
  <compiler angle="radian" autolimits="true"/>
  <option timestep="0.002" integrator="implicitfast" gravity="0 0 -9.81" iterations="30" ls_iterations="8"/>

  <default>
    <joint damping="3.0" armature="0.035" frictionloss="0.04"/>
    <geom condim="3" friction="1.15 0.02 0.002" solref="0.014 1" solimp="0.92 0.97 0.002" contype="1" conaffinity="1"/>
  </default>

  <worldbody>
    <geom name="floor" type="plane" size="20 20 0.1" contype="1" conaffinity="1"/>

    <body name="pelvis" pos="0 0 0.668">
      <freejoint name="root"/>
      <geom name="pelvis_box" type="capsule" fromto="0 -0.055 0 0 0.055 0" size="0.056" mass="5.2" contype="0" conaffinity="0"/>
      <geom name="pelvis_drum_l" type="cylinder" fromto="0 0.082 -0.045 0 0.135 -0.045" size="0.044" mass="0" contype="0" conaffinity="0"/>
      <geom name="pelvis_drum_r" type="cylinder" fromto="0 -0.135 -0.045 0 -0.082 -0.045" size="0.044" mass="0" contype="0" conaffinity="0"/>

      <!-- Waist + Torso + Head -->
      <body name="waist_link" pos="0 0 0.055">
        <joint name="waist_yaw" type="hinge" axis="0 0 1" range="-0.8 0.8" damping="4" armature="0.04"/>
        <geom name="waist_cyl" type="cylinder" size="0.046 0.028" mass="1.2" contype="0" conaffinity="0"/>

        <body name="torso" pos="0 0 0.035">
          <joint name="waist_roll" type="hinge" axis="1 0 0" range="-0.45 0.45" damping="5" armature="0.05"/>
          <joint name="waist_pitch" type="hinge" axis="0 1 0" range="-0.55 0.55" damping="5" armature="0.05"/>
          <geom name="torso_core" type="capsule" fromto="0 0 0.055 0 0 0.215" size="0.084" mass="4.8"/>
          <geom name="torso_chest_l" type="capsule" fromto="0.006 0.048 0.09 0.006 0.062 0.225" size="0.062" mass="2.4" contype="0" conaffinity="0"/>
          <geom name="torso_chest_r" type="capsule" fromto="0.006 -0.048 0.09 0.006 -0.062 0.225" size="0.062" mass="2.4" contype="0" conaffinity="0"/>
          <geom name="sh_drum_l" type="cylinder" fromto="0 0.115 0.235 0 0.165 0.235" size="0.036" mass="0" contype="0" conaffinity="0"/>
          <geom name="sh_drum_r" type="cylinder" fromto="0 -0.165 0.235 0 -0.115 0.235" size="0.036" mass="0" contype="0" conaffinity="0"/>
          <geom name="chest_visor" type="box" pos="0.086 0 0.19" size="0.005 0.052 0.007" mass="0.2" contype="0" conaffinity="0"/>

          <!-- Head / LiDAR dome -->
          <body name="head" pos="0.01 0 0.34">
            <geom name="neck_cyl" type="cylinder" pos="-0.005 0 -0.045" size="0.026 0.032" mass="0.4" contype="0" conaffinity="0"/>
            <geom name="head_dome" type="capsule" fromto="0 0 -0.012 0 0 0.045" size="0.056" mass="1.4"/>
            <geom name="head_lidar_drum" type="cylinder" pos="0 0 0.078" size="0.038 0.014" mass="0" contype="0" conaffinity="0"/>
            <geom name="head_visor" type="box" pos="0.043 0 0.020" size="0.015 0.033 0.0045" mass="0.1" contype="0" conaffinity="0"/>
          </body>

          <!-- Left Arm -->
          <body name="l_upper_arm" pos="0 0.155 0.235">
            <joint name="l_shoulder_pitch" type="hinge" axis="0 1 0" range="-2.4 2.4" damping="1.8" armature="0.015"/>
            <joint name="l_shoulder_roll" type="hinge" axis="1 0 0" range="-0.3 1.8" damping="1.8" armature="0.015"/>
            <geom name="l_upper_arm_g" type="capsule" fromto="0 0 0 0 0.015 -0.185" size="0.028" mass="1.2" contype="0" conaffinity="0"/>
            <body name="l_forearm" pos="0 0.015 -0.19">
              <joint name="l_elbow" type="hinge" axis="0 1 0" range="-1.9 0.2" damping="1.4" armature="0.012"/>
              <geom name="l_elbow_drum" type="cylinder" fromto="0 -0.024 0 0 0.024 0" size="0.028" mass="0" contype="0" conaffinity="0"/>
              <geom name="l_forearm_g" type="capsule" fromto="0 0 0 0.01 0 -0.175" size="0.024" mass="0.9" contype="0" conaffinity="0"/>
              <geom name="l_hand_g" type="sphere" pos="0.015 0 -0.195" size="0.026" mass="0.25" contype="0" conaffinity="0"/>
            </body>
          </body>

          <!-- Right Arm -->
          <body name="r_upper_arm" pos="0 -0.155 0.235">
            <joint name="r_shoulder_pitch" type="hinge" axis="0 1 0" range="-2.4 2.4" damping="1.8" armature="0.015"/>
            <joint name="r_shoulder_roll" type="hinge" axis="1 0 0" range="-1.8 0.3" damping="1.8" armature="0.015"/>
            <geom name="r_upper_arm_g" type="capsule" fromto="0 0 0 0 -0.015 -0.185" size="0.028" mass="1.2" contype="0" conaffinity="0"/>
            <body name="r_forearm" pos="0 -0.015 -0.19">
              <joint name="r_elbow" type="hinge" axis="0 1 0" range="-1.9 0.2" damping="1.4" armature="0.012"/>
              <geom name="r_elbow_drum" type="cylinder" fromto="0 -0.024 0 0 0.024 0" size="0.028" mass="0" contype="0" conaffinity="0"/>
              <geom name="r_forearm_g" type="capsule" fromto="0 0 0 0.01 0 -0.175" size="0.024" mass="0.9" contype="0" conaffinity="0"/>
              <geom name="r_hand_g" type="sphere" pos="0.015 0 -0.195" size="0.026" mass="0.25" contype="0" conaffinity="0"/>
            </body>
          </body>
        </body>
      </body>

      <!-- Left Leg -->
      <body name="l_thigh" pos="0 0.11 -0.045">
        <joint name="l_hip_pitch" type="hinge" axis="0 1 0" range="-1.8 1.6" damping="5.5" armature="0.05"/>
        <joint name="l_hip_roll" type="hinge" axis="1 0 0" range="-0.5 0.9" damping="5.5" armature="0.05"/>
        <joint name="l_hip_yaw" type="hinge" axis="0 0 1" range="-0.7 0.7" damping="3.5" armature="0.03"/>
        <geom name="l_thigh_g" type="capsule" fromto="0 0 -0.01 0 0 -0.29" size="0.042" mass="3.2" contype="0" conaffinity="0"/>
        <body name="l_shin" pos="0 0 -0.30">
          <joint name="l_knee" type="hinge" axis="0 1 0" range="0.0 2.1" damping="5.5" armature="0.05"/>
          <geom name="l_knee_drum" type="cylinder" fromto="0 -0.036 0 0 0.038 0" size="0.042" mass="0" contype="0" conaffinity="0"/>
          <geom name="l_shin_g" type="capsule" fromto="0 0 0 0 0 -0.29" size="0.034" mass="2.2" contype="0" conaffinity="0"/>
          <body name="l_foot" pos="0 0 -0.30">
            <joint name="l_ankle_pitch" type="hinge" axis="0 1 0" range="-0.85 0.85" damping="4.0" armature="0.03"/>
            <joint name="l_ankle_roll" type="hinge" axis="1 0 0" range="-0.5 0.5" damping="3.5" armature="0.03"/>
            <geom name="l_ank_drum" type="cylinder" fromto="0 -0.028 0 0 0.028 0" size="0.028" mass="0" contype="0" conaffinity="0"/>
            <geom name="l_foot_sole" type="box" pos="0.022 0 -0.022" size="0.11 0.050 0.018" mass="0.95"/>
          </body>
        </body>
      </body>

      <!-- Right Leg -->
      <body name="r_thigh" pos="0 -0.11 -0.045">
        <joint name="r_hip_pitch" type="hinge" axis="0 1 0" range="-1.8 1.6" damping="5.5" armature="0.05"/>
        <joint name="r_hip_roll" type="hinge" axis="1 0 0" range="-0.9 0.5" damping="5.5" armature="0.05"/>
        <joint name="r_hip_yaw" type="hinge" axis="0 0 1" range="-0.7 0.7" damping="3.5" armature="0.03"/>
        <geom name="r_thigh_g" type="capsule" fromto="0 0 -0.01 0 0 -0.29" size="0.042" mass="3.2" contype="0" conaffinity="0"/>
        <body name="r_shin" pos="0 0 -0.30">
          <joint name="r_knee" type="hinge" axis="0 1 0" range="0.0 2.1" damping="5.5" armature="0.05"/>
          <geom name="r_knee_drum" type="cylinder" fromto="0 -0.038 0 0 0.036 0" size="0.042" mass="0" contype="0" conaffinity="0"/>
          <geom name="r_shin_g" type="capsule" fromto="0 0 0 0 0 -0.29" size="0.034" mass="2.2" contype="0" conaffinity="0"/>
          <body name="r_foot" pos="0 0 -0.30">
            <joint name="r_ankle_pitch" type="hinge" axis="0 1 0" range="-0.85 0.85" damping="4.0" armature="0.03"/>
            <joint name="r_ankle_roll" type="hinge" axis="1 0 0" range="-0.5 0.5" damping="3.5" armature="0.03"/>
            <geom name="r_ank_drum" type="cylinder" fromto="0 -0.028 0 0 0.028 0" size="0.028" mass="0" contype="0" conaffinity="0"/>
            <geom name="r_foot_sole" type="box" pos="0.022 0 -0.022" size="0.11 0.050 0.018" mass="0.95"/>
          </body>
        </body>
      </body>
    </body>
  </worldbody>

  <actuator>
    <!-- 0..2: Waist -->
    <position name="a_waist_yaw" joint="waist_yaw" kp="110" kv="11" forcerange="-60 60"/>
    <position name="a_waist_roll" joint="waist_roll" kp="170" kv="16" forcerange="-90 90"/>
    <position name="a_waist_pitch" joint="waist_pitch" kp="170" kv="16" forcerange="-90 90"/>

    <!-- 3..5: Left Arm -->
    <position name="a_l_sh_pitch" joint="l_shoulder_pitch" kp="38" kv="4" forcerange="-28 28"/>
    <position name="a_l_sh_roll" joint="l_shoulder_roll" kp="38" kv="4" forcerange="-28 28"/>
    <position name="a_l_elbow" joint="l_elbow" kp="30" kv="3" forcerange="-24 24"/>

    <!-- 6..8: Right Arm -->
    <position name="a_r_sh_pitch" joint="r_shoulder_pitch" kp="38" kv="4" forcerange="-28 28"/>
    <position name="a_r_sh_roll" joint="r_shoulder_roll" kp="38" kv="4" forcerange="-28 28"/>
    <position name="a_r_elbow" joint="r_elbow" kp="30" kv="3" forcerange="-24 24"/>

    <!-- 9..14: Left Leg -->
    <position name="a_l_hip_pitch" joint="l_hip_pitch" kp="240" kv="20" forcerange="-130 130"/>
    <position name="a_l_hip_roll" joint="l_hip_roll" kp="240" kv="20" forcerange="-130 130"/>
    <position name="a_l_hip_yaw" joint="l_hip_yaw" kp="110" kv="10" forcerange="-60 60"/>
    <position name="a_l_knee" joint="l_knee" kp="260" kv="20" forcerange="-150 150"/>
    <position name="a_l_ank_pitch" joint="l_ankle_pitch" kp="160" kv="14" forcerange="-85 85"/>
    <position name="a_l_ank_roll" joint="l_ankle_roll" kp="140" kv="12" forcerange="-70 70"/>

    <!-- 15..20: Right Leg -->
    <position name="a_r_hip_pitch" joint="r_hip_pitch" kp="240" kv="20" forcerange="-130 130"/>
    <position name="a_r_hip_roll" joint="r_hip_roll" kp="240" kv="20" forcerange="-130 130"/>
    <position name="a_r_hip_yaw" joint="r_hip_yaw" kp="110" kv="10" forcerange="-60 60"/>
    <position name="a_r_knee" joint="r_knee" kp="260" kv="20" forcerange="-150 150"/>
    <position name="a_r_ank_pitch" joint="r_ankle_pitch" kp="160" kv="14" forcerange="-85 85"/>
    <position name="a_r_ank_roll" joint="r_ankle_roll" kp="140" kv="12" forcerange="-70 70"/>
  </actuator>
</mujoco>`

const clamp = (v: number, lo: number, hi: number) => (v < lo ? lo : v > hi ? hi : v)

/** Initialize G1 into an athletic crouched stance right on the floor plane (z = 0). */
export function setInitialG1Pose(qpos: Float64Array, qvel: Float64Array, ctrl: Float64Array) {
  qpos.fill(0)
  qvel.fill(0)
  ctrl.fill(0)
  const hipP = -0.26
  const knee = 0.52
  const ankP = -0.26
  qpos[0] = 0
  qpos[1] = 0
  qpos[2] = 0.665
  qpos[3] = 1 // qw

  qpos[9] = 0.03 // slight forward torso pitch puts CoM directly over mid-foot
  qpos[11] = 0.16
  qpos[12] = -0.5
  qpos[14] = -0.16
  qpos[15] = -0.5

  qpos[16] = hipP
  qpos[19] = knee
  qpos[20] = ankP

  qpos[22] = hipP
  qpos[25] = knee
  qpos[26] = ankP

  for (let i = 0; i < 21; i++) ctrl[i] = qpos[7 + i]
}

export interface G1BodyIds {
  pelvis: number
  torso: number
  lFoot: number
  rFoot: number
}

/**
 * 50 Hz whole-body feedback controller using true whole-body CoM (`subtree_com`)
 * relative to the foot support polygon + Capture-Point (Raibert) stepping.
 */
export function computeG1Control(
  qpos: Float64Array,
  qvel: Float64Array,
  ctrl: Float64Array,
  subtreeCom: Float64Array,
  xpos: Float64Array,
  ids: G1BodyIds,
  time: number,
  mode: GaitMode,
) {
  const qw = qpos[3]
  const qx = qpos[4]
  const qy = qpos[5]
  const qz = qpos[6]

  // ZYX Euler angles of pelvis:
  // roll > 0 => right shoulder drops (-Y); pitch > 0 => torso leans forward (+X)
  const roll = Math.atan2(2 * (qw * qx + qy * qz), 1 - 2 * (qx * qx + qy * qy))
  const pitch = Math.asin(clamp(2 * (qw * qy - qz * qx), -1, 1))
  const yaw = Math.atan2(2 * (qw * qz + qx * qy), 1 - 2 * (qy * qy + qz * qz))

  const cy = Math.cos(yaw)
  const sy = Math.sin(yaw)

  // Pelvis linear & angular velocity in heading frame
  const vx = cy * qvel[0] + sy * qvel[1]
  const vy = -sy * qvel[0] + cy * qvel[1]
  const wx = cy * qvel[3] + sy * qvel[4]
  const wy = -sy * qvel[3] + cy * qvel[4]
  const wz = qvel[5]

  // Whole-body CoM (subtree_com of pelvis) vs mid-support point between feet
  const comX = subtreeCom[ids.pelvis * 3]
  const comY = subtreeCom[ids.pelvis * 3 + 1]
  const lfX = xpos[ids.lFoot * 3]
  const lfY = xpos[ids.lFoot * 3 + 1]
  const rfX = xpos[ids.rFoot * 3]
  const rfY = xpos[ids.rFoot * 3 + 1]
  const midX = 0.5 * (lfX + rfX) + 0.02 * cy
  const midY = 0.5 * (lfY + rfY) + 0.02 * sy

  // CoM error relative to support center in robot heading frame
  const dxW = comX - midX
  const dyW = comY - midY
  const comErrX = cy * dxW + sy * dyW // > 0 means CoM is ahead of mid-foot
  const comErrY = -sy * dxW + cy * dyW // > 0 means CoM is to the left (+Y) of mid-foot

  // World drift from origin (gentle station-keeping)
  const originX = cy * comX + sy * comY
  const originY = -sy * comX + cy * comY

  const baseHip = -0.26
  const baseKnee = 0.52
  const baseAnk = -0.26

  // Waist keeps upper torso upright:
  // If pelvis pitches forward (pitch > 0), waist_pitch < 0 tilts torso back (-X? wait: +Y axis => +angle tilts +Z toward +X! Let's check: R_y(+a)[0,0,+1] = [+sin(a),0,cos(a)]!)
  // YES: for an UPWARD link (+Z), +angle around +Y tilts it FORWARD (+X), so -pitch restores vertical!
  // For an UPWARD link (+Z), +angle around +X tilts it RIGHT (-Y), so -roll restores vertical!
  ctrl[0] = clamp(-0.55 * yaw - 0.14 * wz, -0.5, 0.5)
  ctrl[1] = clamp(-0.7 * roll - 0.12 * wx, -0.38, 0.38)
  ctrl[2] = clamp(0.03 - 0.75 * pitch - 0.14 * wy, -0.42, 0.42)

  // Sign check for ankle_pitch (axis +Y, foot sole extends +X):
  // R_y(+a)[+0.1, 0, 0] = [0.1*cos(a), 0, -0.1*sin(a)] => +ank_pitch pushes TOES DOWN (-Z), shifting CoP forward (+X) to push CoM BACKWARD!
  // Therefore when CoM is ahead (comErrX > 0, vx > 0, pitch > 0), ankPitchFb MUST BE POSITIVE!
  // Sign check for ankle_roll (axis +X, foot sole extends ±Y):
  // R_x(+a)[0, +0.05, 0] = [0, 0.05*cos(a), +0.05*sin(a)] => +ank_roll lifts LEFT edge (+Y) and presses RIGHT edge (-Y) down!
  // When CoM is too far RIGHT (comErrY < 0, vy < 0, roll > 0), pressing RIGHT edge down (+ank_roll > 0) pushes CoM back LEFT!
  // Therefore ankRollFb MUST BE POSITIVE when roll > 0 or comErrY < 0 (-comErrY, -vy)!
  const ankPitchFb = 1.45 * comErrX + 0.38 * vx + 0.65 * pitch + 0.14 * wy
  const ankRollFb = -1.35 * comErrY - 0.34 * vy + 0.6 * roll + 0.12 * wx

  if (mode === 'stand') {
    const hipPitchFb = 0.55 * pitch + 0.12 * wy + 0.35 * comErrX
    const hipRollFb = 0.45 * roll + 0.1 * wx - 0.3 * comErrY

    ctrl[3] = clamp(0.05 - 0.6 * pitch - 0.25 * vx, -0.9, 0.9)
    ctrl[4] = clamp(0.16 + Math.max(0, 0.7 * roll), 0.06, 0.95)
    ctrl[5] = -0.52
    ctrl[6] = clamp(0.05 - 0.6 * pitch - 0.25 * vx, -0.9, 0.9)
    ctrl[7] = clamp(-0.16 - Math.max(0, -0.7 * roll), -0.95, -0.06)
    ctrl[8] = -0.52

    ctrl[9] = clamp(baseHip + hipPitchFb, -1.2, 0.8)
    ctrl[10] = clamp(0.02 + hipRollFb, -0.4, 0.6)
    ctrl[11] = clamp(-0.35 * yaw, -0.4, 0.4)
    ctrl[12] = baseKnee
    ctrl[13] = clamp(baseAnk + ankPitchFb, -0.7, 0.7)
    ctrl[14] = clamp(-0.02 + ankRollFb, -0.42, 0.42)

    ctrl[15] = clamp(baseHip + hipPitchFb, -1.2, 0.8)
    ctrl[16] = clamp(-0.02 + hipRollFb, -0.6, 0.4)
    ctrl[17] = clamp(-0.35 * yaw, -0.4, 0.4)
    ctrl[18] = baseKnee
    ctrl[19] = clamp(baseAnk + ankPitchFb, -0.7, 0.7)
    ctrl[20] = clamp(0.02 + ankRollFb, -0.42, 0.42)
    return
  }

  // Walking / active stepping mode (1.35 Hz)
  // Smooth weight shift + short swing clearance + Raibert capture-point foot placement:
  // For a DOWNWARD thigh (-Z):
  //   R_y(hip_pitch)[0,0,-L] = [-L*sin(hip_pitch), 0, -L*cos(hip_pitch)]
  //   => NEGATIVE hip_pitch swings the foot FORWARD (+X)!
  //   R_x(hip_roll)[0,0,-L] = [0, +L*sin(hip_roll), -L*cos(hip_roll)]
  //   => POSITIVE hip_roll swings the foot LEFT (+Y)!
  const omega = 2 * Math.PI * 1.35
  const phase = time * omega
  const s = Math.sin(phase) // > 0: left swing / right stance; < 0: right swing / left stance
  const lSwing = Math.max(0, s) ** 1.3
  const rSwing = Math.max(0, -s) ** 1.3

  // Lateral pelvis shift toward stance leg:
  // During left swing (s > 0), right foot (-Y) is stance => shift CoM RIGHT (-Y).
  // Pushing stance hip_roll POSITIVE tilts pelvis relative to stance leg so CoM moves over stance foot!
  const sway = 0.075 * s

  // Desired gentle station-keeping velocity toward origin
  const vxCmd = clamp(-0.35 * originX, -0.15, 0.15)
  const vyCmd = clamp(-0.35 * originY, -0.12, 0.12)

  // Raibert capture-point step target:
  // If moving forward too fast (vx > vxCmd), swing foot must step FORWARD (+X => NEGATIVE hip_pitch)!
  // If moving left too fast (vy > vyCmd), swing foot must step LEFT (+Y => POSITIVE hip_roll)!
  const raibertPitch = clamp(-0.75 * (vx - vxCmd) - 0.8 * comErrX, -0.38, 0.38)
  const raibertRoll = clamp(0.65 * (vy - vyCmd) + 0.7 * comErrY, -0.25, 0.25)
  const yawStep = clamp(-0.45 * yaw - 0.12 * wz, -0.3, 0.3)

  const kneeLift = 0.36
  // Gentle in-place marching / walking stride oscillation (cos leads sin by 90° so foot swings forward during lift)
  const strideOsc = -0.11 * Math.cos(phase)

  // Left leg (swing when lSwing > 0, stance when rSwing > 0)
  const lStanceW = 1 - lSwing
  ctrl[9] = clamp(
    baseHip - 0.5 * kneeLift * lSwing + strideOsc + lSwing * raibertPitch + lStanceW * (0.45 * pitch + 0.25 * comErrX),
    -1.35,
    0.85,
  )
  ctrl[10] = clamp(0.02 + sway + lSwing * raibertRoll + lStanceW * (0.35 * roll), -0.42, 0.65)
  ctrl[11] = yawStep
  ctrl[12] = clamp(baseKnee + kneeLift * lSwing, 0.12, 1.5)
  ctrl[13] = clamp(
    baseAnk - 0.5 * kneeLift * lSwing - strideOsc * 0.4 + lStanceW * ankPitchFb - lSwing * 0.5 * pitch,
    -0.75,
    0.75,
  )
  ctrl[14] = clamp(-0.02 - sway + lStanceW * ankRollFb - lSwing * 0.4 * roll, -0.42, 0.42)

  // Right leg (swing when rSwing > 0, stance when lSwing > 0)
  const rStanceW = 1 - rSwing
  ctrl[15] = clamp(
    baseHip - 0.5 * kneeLift * rSwing - strideOsc + rSwing * raibertPitch + rStanceW * (0.45 * pitch + 0.25 * comErrX),
    -1.35,
    0.85,
  )
  ctrl[16] = clamp(-0.02 + sway + rSwing * raibertRoll + rStanceW * (0.35 * roll), -0.65, 0.42)
  ctrl[17] = yawStep
  ctrl[18] = clamp(baseKnee + kneeLift * rSwing, 0.12, 1.5)
  ctrl[19] = clamp(
    baseAnk - 0.5 * kneeLift * rSwing + strideOsc * 0.4 + rStanceW * ankPitchFb - rSwing * 0.5 * pitch,
    -0.75,
    0.75,
  )
  ctrl[20] = clamp(0.02 - sway + rStanceW * ankRollFb - rSwing * 0.4 * roll, -0.42, 0.42)

  // Counter-rotating arm swing (negative shoulder_pitch swings arm FORWARD!)
  // Left leg swings forward when strideOsc < 0 (cos > 0), so right arm swings forward at same time
  const armOsc = 0.28 * Math.cos(phase)
  ctrl[3] = clamp(armOsc - 0.4 * pitch, -1.0, 1.0)
  ctrl[4] = clamp(0.16 + Math.max(0, 0.6 * roll), 0.06, 0.9)
  ctrl[5] = clamp(-0.55 - 0.18 * Math.max(0, -Math.cos(phase)), -1.1, -0.25)

  ctrl[6] = clamp(-armOsc - 0.4 * pitch, -1.0, 1.0)
  ctrl[7] = clamp(-0.16 - Math.max(0, -0.6 * roll), -0.9, -0.06)
  ctrl[8] = clamp(-0.55 - 0.18 * Math.max(0, Math.cos(phase)), -1.1, -0.25)
}
