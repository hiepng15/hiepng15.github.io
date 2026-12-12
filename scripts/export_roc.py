"""Reproduce the MFCC + LOF curves with the acoustic-emission project's Python environment.

python -B scripts/export_roc.py REPO --damage-folder DAMAGE --non-damage-folder TRAFFIC --noise-folder NOISE

REPO is a checkout of hiepng15/acoustic-emission-wire-break-detection.
The three processed CSV directories are private and are never copied to the website.
"""

import argparse
import json
import os
import sys
from dataclasses import replace
from pathlib import Path
from tempfile import TemporaryDirectory
from unittest.mock import patch


def export(args, scratch):
    os.environ["MPLCONFIGDIR"] = os.environ["NUMBA_CACHE_DIR"] = scratch
    sys.path[:0] = [str(args.repo / "src"), str(args.repo)]
    import run_experiments
    from acoustic_emission import pipeline

    reference = args.repo / "results" / "legacy_dataset" / "mfcc_lof"
    curves = []

    def collect(metrics, output_dir, *_, evaluation_condition, **kwargs):
        condition = output_dir.relative_to(scratch)
        expected = json.loads((reference / condition / "metrics.json").read_text())
        auc = float(metrics["roc_auc"])
        if auc != expected["roc_auc"] or metrics["confusion_matrix"].tolist() != expected["confusion_matrix"]:
            raise ValueError(f"{condition}: got AUC {auc}, expected {expected['roc_auc']}. Check input data.")
        snr = evaluation_condition["snr_db"]
        label = "Clean" if snr is None else f"{snr:g} dB"
        points = list(zip(metrics["fpr"].tolist(), metrics["tpr"].tolist(), strict=True))
        curves.append({"label": label, "auc": auc, "points": points})
        print(f"{label}: {len(points)} ROC points, AUC {auc:.6f}")
        return {"roc_auc": auc, "accuracy": float(metrics["accuracy"])}

    data, normalization, evaluation, hpo, robustness = run_experiments._experiment_configs(args)
    # Capture the exact rates before the upstream writer discards them after plotting.
    with patch.object(pipeline, "_save_outputs", collect):
        pipeline.run_snr_robustness_experiment(
            dataset_cfg=data,
            feature_cfg=pipeline.FeatureConfig(kind="mfcc"),
            model_cfg=pipeline.ModelConfig(kind="lof"),
            eval_cfg=evaluation,
            normalization_cfg=normalization,
            hpo_cfg=hpo,
            robustness_cfg=replace(robustness, noise_modes=("background_noise",)),
            output_dir=scratch,
        )

    if [curve["label"] for curve in curves] != ["Clean", "15 dB", "10 dB", "5 dB", "2 dB"]:
        raise ValueError("Unexpected noise conditions")
    args.output.parent.mkdir(exist_ok=True, parents=True)
    args.output.write_text(json.dumps(curves, allow_nan=False) + "\n", encoding="utf-8")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("repo", type=Path)
    parser.add_argument("--damage-folder", required=True, type=Path)
    parser.add_argument("--non-damage-folder", required=True, type=Path)
    parser.add_argument("--noise-folder", required=True, type=Path)
    parser.add_argument("--output", type=Path, default=Path(__file__).resolve().parents[1] / "src/projects/roc.json")
    with TemporaryDirectory() as scratch_dir:
        export(parser.parse_args(), scratch_dir)
