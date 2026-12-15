---
title: 'GPU support in Parcels ⚡'
date: '2026-12-14'
authors:
  - name: Wyatt Sieminski
    github: wyatt-fluidnumerics
  - name: Erik van Sebille
    github: erikvansebille
summary: 'GPU support is now available in Parcels, allowing you to massively accelerate large particle computations.'
---

We are excited to announce that we have recently updated Parcels to support GPU-accelerated simulations of Lagrangian trajectories! Following the release of [Parcels v4](https://parcels-code.org/blog/parcels-v4), we
turned our attention towards leveraging scientific Python tools to speed up Parcels' performance. We were particularly interested in improving performance for simulations with large numbers of particles (>&nbsp;~100,000),
which lagged behind the speed of v3's JIT compilation.

With this update, users can now hold the data variables of their xarray or uxarray datasets in [CuPy](https://cupy.dev/) arrays instead of [NumPy](https://numpy.org/) arrays when creating a [FieldSet](https://docs.parcels-code.org/en/latest/reference/parcels/FieldSet.html).
Parcels then automatically detects the CuPy arrays and creates its internal arrays, including the particle data, in CuPy. The result is that the whole simulation is
performed on the GPU. This approach is particularly performant at high particle counts, where compute times (wall time excluding time spent on file I/O) are up to 100x faster than Parcels v4 on a CPU, and between 10-20x faster than
v3 with JIT compilation:

<figure>
  <img
    src='https://parcels-code.org/posts/parcels-gpu/simulation_gpu_compute_time_with_v3.png'
    alt='Compute time against the number of particles for Parcels v4 with NumPy and Parcels v3 with JIT on one CPU core, and for Parcels v4 with CuPy on an NVIDIA V100, an NVIDIA A100 and an AMD MI300A'
    style={{ width: '50%', display: 'block', margin: '0 auto' }}
  />
  <figcaption style={{ fontSize: '0.8em', opacity: 0.6, textAlign: 'center' }}>
    Compute time of a one-day simulation with AdvectionRK2_3D (96 time steps of
    15 minutes) on a curvilinear C-grid ocean model with 768 × 424 cells and 50
    depth levels, against the number of particles.
  </figcaption>
</figure>

Currently, Parcels' GPU support is very new, and is not fully integrated with some of our other [performance optimizations](https://docs.parcels-code.org/en/latest/user_guide/simulation_performance.html) that aim
at optimizing file I/O operations, such as `FieldSet.to_chunk_cached_arrays()`.

For more details on required system packages and hardware (NVIDIA vs. AMD GPUs), how to load xarray datasets into CuPy arrays, and our ongoing work integrating GPU support with our file I/O optimizations, please check out the [GPU documentation](https://docs.parcels-code.org/en/latest/user_guide/simulation_gpu.html).

We welcome feedback from the community, and encourage users to try out GPU-accelerated Parcels simulations and [report any issues or suggestions](https://github.com/Parcels-Code/parcels/issues) or connect with us on our [Zulip CLAM community](https://clam-community.github.io).

<div style={{ fontSize: '0.8em', opacity: 0.6 }}>
  Funded by the [WarmWorld ELPHE
  project](https://www.geomar.de/en/research/ongoing-projects/project-details/prj/376612?cHash=449a07d057ea0d890287bd2b8ca26e8b)
  funded by the German Federal Ministry for Research, Technology and Space
  (BMFTR) and the [NWO Vici project “Tracing Marine Macroplastics by Unraveling
  the Ocean’s Multiscale Transport
  Processes”](https://www.nwo.nl/en/projects/vic222025).
</div>
