---
title_en: Virtual sensors project
title_fr: Projet capteurs virtuels
url: /work/virtual-sensors
---
# Virtual sensors for vehicles
Amine prepared the data, engineered the features, trained and compared the models, and built the simulation demonstrator.
A virtual sensor is software that estimates a quantity that is hard or expensive to measure, from signals the vehicle already has.
## Side-slip angle
Side-slip is the angle between where a car points and where it actually goes. It shows when a car starts to slide. Inputs: yaw rate, acceleration, steering, speed and the four wheel speeds.
Pipeline: clean raw signals and bring them to one clock; reduce redundancy and keep physically meaningful inputs; scale them; model them over time.
Models compared:
- Physics observers (Kalman): very light, lose accuracy at high slip.
- Boosted trees (XGBoost): strong, light baseline; history only through hand-made windows.
- Recurrent networks (GRU, LSTM): read sequences, but tend to smooth sudden events.
- Temporal Fusion Transformer (TFT): attention goes straight to the relevant past moments; heavy, so it needs compression.
Demonstrator: a car driven by hand in the CARLA simulator, where the true angle is known. XGBoost ran live and the TFT ran afterwards on the same recording. On that one drive the TFT followed the true angle more closely than XGBoost. <!-- figures -->The error (RMSE) was 1.01 degrees for the TFT and 1.35 for XGBoost, about 25% lower for the TFT.<!-- /figures --> The gap shows mostly in fast changes. This is one simulated run, not proof that transformers always win, and not a road validation.
Lessons:
- At the first sample there is no history. Moving an estimator from Python to Simulink, Amine wanted one explicit rule that works the same in both, so the start of the history was filled, and three ways of training with it were compared. History must also stop at the edge of each recording.
- One version used earlier values of side-slip itself. A real car may not have them, and feeding the model its own predictions lets one error influence the next. Amine explored both: models that reuse their predictions, and models that rely on the sensors alone.
- An average error can look reasonable even when the response arrives late, so check that the estimate peaks at the right moment in a turn.
## Wheel forces
The same approach estimates the forces on a wheel, which normally need instrumented wheels. Signals were cleaned and resampled to 100 Hz, and redundancy was reduced. A neural network (MLP), boosted trees and a physics model were compared. Boosted trees were the best overall compromise. The physics model was less precise but kept estimates mechanically plausible. Uses such as durability still need their own validation.
Public article, in French: https://www.reply.com/autonomous-reply/fr/capteurs-virtuels-forces-roue
## Running in a car
This is the hard part, above all for the TFT, the most accurate model on the simulated drive. Car computers have little memory and only milliseconds to answer, and some operations are not supported once a model moves from Python to C++. An accurate model that answers too late is useless. Techniques to shrink a model: pruning, 8-bit quantisation and knowledge distillation. These are general techniques; there is no published result of a deployment in a car.
